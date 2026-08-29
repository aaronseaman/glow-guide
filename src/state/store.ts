import { useSyncExternalStore } from 'preact/compat';
import { db, ensureSeeded } from '../db/db';
import type {
  Attempt,
  CollectibleCardState,
  CompletedActivity,
  DayLog,
  GuideId,
  Helpfulness,
  InsightRecord,
  IntimacyPreference,
  LocalEvent,
  LocalEventType,
  MemoryEntry,
  MojoState,
  NeedId,
  PreferenceValue,
  Profile,
  PullRecord,
  Rarity,
  SafetyState,
  ScreeningEntry,
  Settings,
  ShownDevelopmentTip,
  Unlock,
  Wallet,
  WatchForCheckIn,
  WatchForValue,
  WeatherEntry,
  WeatherId,
} from '../db/types';
import type { AttemptOutcome } from '../db/types';
import { CELEBRATIONS, fillTemplate } from '../content/celebrations';
import { INSIGHT_RULES } from '../content/insightRules';
import { NEEDS_BY_ID } from '../content/needs';
import { scanText } from '../content/safetyRules';
import { hashPin, verifyPin as verifyPinHash } from '../safety/pin';
import { CATALOGUE_BY_ID, type ChestDefinition, openChest } from '../game/catalogue';
import { applyReward, calculateReward, isCrisis, spend } from '../game/rewards';
import type { CardDefinition } from '../content/cardPool';
import { CLOSENESS_SET_REWARD } from '../content/closenessQuestions';
import { DUPLICATE_REFUND, PULL_COST, pull } from '../game/gacha';
import { computeMetrics, newlyReached } from '../game/progress';
import { QUESTS_BY_ID } from '../game/suggest';
import { stageForWeeks } from '../content/motherTimeline';
import { transition } from '../safety/machine';
import { isAnniversary, isMonthMark, toDayKey, weeksSince, yearsSince } from '../util/date';

export interface AppState {
  ready: boolean;
  profile: Profile | null;
  settings: Settings | null;
  wallet: Wallet | null;
  safety: SafetyState | null;
  mojo: MojoState | null;
  attempts: Attempt[];
  weather: WeatherEntry[];
  screenings: ScreeningEntry[];
  unlocks: Unlock[];
  insights: InsightRecord[];
  memories: MemoryEntry[];
  today: DayLog | null;
  intimacyPreferences: IntimacyPreference[];
  localEvents: LocalEvent[];
  completedActivities: CompletedActivity[];
  cardStates: CollectibleCardState[];
  pulls: PullRecord[];
  watchForCheckIns: WatchForCheckIn[];
  shownDevelopmentTips: ShownDevelopmentTip[];
  /** True whenever a PIN is set and hasn't been entered yet this launch. Resets to
   *  true on every fresh boot — the lock is never "remembered" past a reload. */
  locked: boolean;
  /** Set briefly after any coin/gem gain, for the reward-burst toast; cleared by the UI once shown. */
  lastReward: { coins: number; gems: number; at: number } | null;
  /** Queued celebrations to show on next paint — the iOS notification fallback. */
  pendingCelebrations: PendingCelebration[];
}

export interface PendingCelebration {
  id: string;
  title: string;
  body: string;
  artId: string;
  coins: number;
  gems: number;
}

let state: AppState = {
  ready: false,
  profile: null,
  settings: null,
  wallet: null,
  safety: null,
  mojo: null,
  attempts: [],
  weather: [],
  screenings: [],
  unlocks: [],
  insights: [],
  memories: [],
  today: null,
  intimacyPreferences: [],
  localEvents: [],
  completedActivities: [],
  cardStates: [],
  pulls: [],
  watchForCheckIns: [],
  shownDevelopmentTips: [],
  locked: false,
  lastReward: null,
  pendingCelebrations: [],
};

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function set(patch: Partial<AppState>) {
  state = { ...state, ...patch };
  emit();
}

export function subscribe(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function getState(): AppState {
  return state;
}

export function useApp(): AppState {
  return useSyncExternalStore(subscribe, getState);
}

/* ------------------------------------------------------------------ *
 * Boot
 * ------------------------------------------------------------------ */

export async function boot(): Promise<void> {
  await ensureSeeded();
  await refresh();
  await openToday();
  // The lock, if any, is decided fresh on every boot — never remembered past a reload.
  set({ locked: Boolean(state.settings?.pinEnabled && state.settings.pinHash) });
  set({ ready: true });
}

export async function refresh(): Promise<void> {
  const [profile, settings, wallet, safety, mojo, attempts, weather, screenings, unlocks, insights, memories, intimacyPreferences] =
    await Promise.all([
      db.profile.get('me'),
      db.settings.get('settings'),
      db.wallet.get('wallet'),
      db.safety.get('safety'),
      db.mojo.get('mojo'),
      db.attempts.orderBy('at').reverse().limit(400).toArray(),
      db.weather.orderBy('at').reverse().limit(180).toArray(),
      db.screenings.orderBy('at').reverse().toArray(),
      db.unlocks.toArray(),
      db.insights.orderBy('at').reverse().limit(20).toArray(),
      db.memories.orderBy('at').reverse().limit(100).toArray(),
      db.intimacyPreferences.toArray(),
    ]);
  const [localEvents, completedActivities, cardStates, pulls, watchForCheckIns, shownDevelopmentTips] = await Promise.all([
    db.localEvents.orderBy('at').reverse().limit(400).toArray(),
    db.completedActivities.orderBy('at').reverse().toArray(),
    db.cardStates.toArray(),
    db.pulls.orderBy('at').reverse().limit(200).toArray(),
    db.watchForCheckIns.orderBy('at').reverse().limit(200).toArray(),
    db.shownDevelopmentTips.orderBy('shownAt').reverse().limit(50).toArray(),
  ]);

  set({
    profile: profile ?? null,
    settings: settings ?? null,
    wallet: wallet ?? null,
    safety: safety ?? null,
    mojo: mojo ?? null,
    attempts,
    weather,
    screenings,
    unlocks,
    insights,
    intimacyPreferences,
    localEvents,
    completedActivities,
    cardStates,
    pulls,
    watchForCheckIns,
    shownDevelopmentTips,
    memories,
  });
}

/** Called on every launch. Handles the day roll-over and queues missed celebrations. */
export async function openToday(): Promise<void> {
  const key = toDayKey();
  let day = await db.days.get(key);
  if (!day) {
    day = { id: key, openedAt: Date.now(), interactions: 0, weatherLogged: false, celebrationsShown: [] };
    await db.days.put(day);
  }
  set({ today: day });
  await queueCelebrations(day);
}

async function saveDay(patch: Partial<DayLog>): Promise<void> {
  const current = state.today;
  if (!current) return;
  const next = { ...current, ...patch };
  await db.days.put(next);
  set({ today: next });
}

/* ------------------------------------------------------------------ *
 * Celebrations (the iOS "no background push" fallback)
 * ------------------------------------------------------------------ */

async function queueCelebrations(day: DayLog): Promise<void> {
  const { profile } = state;
  if (!profile?.profileCompleted) return;

  const today = day.id;
  const shown = new Set(day.celebrationsShown);
  const queue: PendingCelebration[] = [];

  const push = (id: string, templateId: string, vars: Record<string, string | number>) => {
    if (shown.has(id)) return;
    const tpl = CELEBRATIONS.find((c) => c.id === templateId);
    if (!tpl) return;
    queue.push({
      id,
      title: fillTemplate(tpl.title, vars),
      body: fillTemplate(tpl.body, vars),
      artId: tpl.artId,
      coins: tpl.reward.coins,
      gems: tpl.reward.gems,
    });
  };

  if (profile.birthday && isAnniversary(profile.birthday, today)) {
    push(`mother-birthday-${today}`, 'cel-mother-birthday', {
      name: profile.name,
      guide: profile.guideId,
    });
  }

  for (const child of profile.children) {
    if (isAnniversary(child.birthday, today)) {
      push(`child-birthday-${child.id}-${today}`, 'cel-child-birthday', {
        name: child.name,
        age: yearsSince(child.birthday, today),
      });
    } else if (isMonthMark(child.birthday, today)) {
      const months = Math.max(1, Math.round(weeksSince(child.birthday, today) / 4.345));
      if (months <= 24) {
        push(`child-month-${child.id}-${today}`, 'cel-month-mark', { name: child.name, age: months });
      }
    }
  }

  // "You came back" — only after a real gap, and only once.
  const lastAttempt = state.attempts[0];
  if (lastAttempt) {
    const gapDays = Math.floor((Date.now() - lastAttempt.at) / 86_400_000);
    if (gapDays >= 7) push(`return-${today}`, 'cel-return', {});
  }

  if (queue.length) set({ pendingCelebrations: queue });
}

export async function acceptCelebration(c: PendingCelebration): Promise<void> {
  const { wallet, today, safety } = state;
  if (!wallet || !today || !safety) return;

  if (!isCrisis(safety.level)) {
    const next = applyReward(wallet, { coins: c.coins, gems: c.gems, stars: 0 });
    await db.wallet.put(next);
    await db.rewards.add({ at: Date.now(), day: today.id, reason: c.id, coins: c.coins, gems: c.gems, stars: 0 });
    set({ wallet: next });
  }

  await db.memories.add({
    at: Date.now(),
    day: today.id,
    kind: 'celebration',
    title: c.title,
    body: c.body,
    artId: c.artId,
  });

  await saveDay({ celebrationsShown: [...today.celebrationsShown, c.id] });
  set({ pendingCelebrations: state.pendingCelebrations.filter((p) => p.id !== c.id) });
  await refresh();
}

/* ------------------------------------------------------------------ *
 * Profile & settings
 * ------------------------------------------------------------------ */

export async function saveProfile(patch: Partial<Profile>): Promise<void> {
  const current = state.profile;
  if (!current) return;
  const next = { ...current, ...patch };
  await db.profile.put(next);
  set({ profile: next });
  document.documentElement.dataset.theme = next.theme;
}

export async function saveSettings(patch: Partial<Settings>): Promise<void> {
  const current = state.settings;
  if (!current) return;
  const next = { ...current, ...patch };
  await db.settings.put(next);
  set({ settings: next });
}

/* ------------------------------------------------------------------ *
 * Daily loop
 * ------------------------------------------------------------------ */

export async function logWeather(weather: WeatherId, underneath: string[], note?: string): Promise<void> {
  const day = toDayKey();
  await db.weather.add({ day, at: Date.now(), weather, underneath, note });
  await saveDay({ weatherLogged: true });

  if (note) await checkText(note);
  if (underneath.includes('partner')) {
    // Naming the partner as a source of weight is not itself a safety signal, but it
    // does mean partner-based quests should not be pushed today.
    await saveSettings({});
  }

  await awardParticipation('weather-logged', 4);
  await refresh();
}

/** Runs the text scanner and escalates the safety machine if needed. */
export async function checkText(text: string): Promise<boolean> {
  const signal = scanText(text);
  if (!signal) return false;
  await applySafetyEvent({ type: 'text-signal', level: signal.level, reason: signal.reason });
  return true;
}

export async function applySafetyEvent(event: Parameters<typeof transition>[1]): Promise<void> {
  const current = state.safety;
  if (!current) return;
  const { state: next } = transition(current, event);
  await db.safety.put(next);
  set({ safety: next });
}

export async function reportPartnerRisk(): Promise<void> {
  await applySafetyEvent({ type: 'partner-risk-reported' });
  await saveSettings({ partnerContentEnabled: false });
}

export interface RecordAttemptInput {
  questId: string;
  needId: NeedId;
  outcome: AttemptOutcome;
  minutesOffered: number | null;
}

export async function recordAttempt(input: RecordAttemptInput): Promise<number> {
  const day = toDayKey();
  const id = await db.attempts.add({
    at: Date.now(),
    day,
    questId: input.questId,
    needId: input.needId,
    outcome: input.outcome,
    helpfulness: 'unanswered',
    minutesOffered: input.minutesOffered,
  });

  const quest = QUESTS_BY_ID.get(input.questId);
  await awardParticipation(
    `attempt:${input.questId}`,
    quest?.reward.coins ?? 5,
    quest?.reward.gems ?? 0,
    input.outcome,
  );
  await refresh();
  return id as number;
}

export async function recordReflection(attemptId: number, helpfulness: Helpfulness): Promise<void> {
  await db.attempts.update(attemptId, { helpfulness });
  if (helpfulness === 'worse') {
    // Nothing punitive happens; the quest is simply retired in suggest.ts.
  }
  await refresh();
  await recomputeInsights();
}

/** The single place currency is created. */
async function awardParticipation(
  reason: string,
  baseCoins: number,
  baseGems = 0,
  outcome: AttemptOutcome = 'completed',
): Promise<void> {
  const { wallet, safety, today } = state;
  if (!wallet || !safety || !today) return;

  const result = calculateReward({
    outcome,
    helpfulness: 'unanswered',
    baseCoins,
    baseGems,
    interactionsToday: today.interactions,
    safetyLevel: safety.level,
  });

  if (result.suppressedByCrisis) return;

  const next = applyReward(wallet, result);
  await db.wallet.put(next);
  await db.rewards.add({
    at: Date.now(),
    day: today.id,
    reason,
    coins: result.coins,
    gems: result.gems,
    stars: result.stars,
  });
  await saveDay({ interactions: today.interactions + 1 });
  set({ wallet: next, lastReward: result.coins || result.gems ? { coins: result.coins, gems: result.gems, at: Date.now() } : state.lastReward });

  await grantMilestones();
}

/** Clears the reward-burst toast once the UI has shown it. */
export function clearLastReward(): void {
  set({ lastReward: null });
}

async function grantMilestones(): Promise<void> {
  const { wallet, safety } = state;
  if (!wallet || !safety || isCrisis(safety.level)) return;

  const attempts = await db.attempts.toArray();
  const weather = await db.weather.toArray();
  const unlocks = await db.unlocks.toArray();
  const metrics = computeMetrics(wallet, attempts, weather);
  const reached = newlyReached(metrics, unlocks);
  if (!reached.length) return;

  let w = wallet;
  const now = Date.now();
  const day = toDayKey();
  for (const ms of reached) {
    await db.unlocks.put({ id: ms.id, at: now, source: 'milestone' });
    w = applyReward(w, { coins: ms.reward.coins, gems: ms.reward.gems, stars: 0 });
    await db.rewards.add({ at: now, day, reason: ms.id, coins: ms.reward.coins, gems: ms.reward.gems, stars: 0 });
    await db.memories.add({ at: now, day, kind: 'milestone', title: ms.title, body: ms.body, artId: ms.artId });
  }
  await db.wallet.put(w);
  set({ wallet: w });
}

/* ------------------------------------------------------------------ *
 * Insights
 * ------------------------------------------------------------------ */

export async function recomputeInsights(): Promise<void> {
  const attempts = await db.attempts.toArray();
  const weather = await db.weather.toArray();
  const answered = attempts.filter((a) => a.helpfulness !== 'unanswered').length;

  const existing = await db.insights.toArray();
  const seen = new Set(existing.map((i) => i.ruleId));

  for (const rule of INSIGHT_RULES) {
    if (answered < rule.minEvidence) continue;
    if (seen.has(rule.id)) continue;
    const text = rule.evaluate({
      attempts,
      weather,
      needLabel: (id) => NEEDS_BY_ID[id]?.label.toLowerCase() ?? String(id),
      questTitle: (id) => QUESTS_BY_ID.get(id)?.title ?? 'that one',
    });
    if (text) await db.insights.add({ at: Date.now(), ruleId: rule.id, text, dismissed: false });
  }
  await refresh();
}

export async function dismissInsight(id: number): Promise<void> {
  await db.insights.update(id, { dismissed: true });
  await refresh();
}

/* ------------------------------------------------------------------ *
 * Shop & chests
 * ------------------------------------------------------------------ */

export async function buyItem(itemId: string): Promise<{ ok: boolean; message?: string }> {
  const { wallet } = state;
  const item = CATALOGUE_BY_ID.get(itemId);
  if (!wallet || !item) return { ok: false, message: 'That item is not available.' };
  if (item.giftOnly) return { ok: false, message: 'This one arrives as a gift, not a purchase.' };

  const next = spend(wallet, item.cost);
  if (!next) return { ok: false, message: 'Not enough yet. It will keep.' };

  await db.wallet.put(next);
  await db.unlocks.put({ id: item.id, at: Date.now(), source: 'shop' });
  set({ wallet: next });
  await refresh();
  return { ok: true };
}

export async function openChestNow(chest: ChestDefinition): Promise<{ ok: boolean; itemId?: string; coins?: number; message?: string }> {
  const { wallet, unlocks } = state;
  if (!wallet) return { ok: false };
  const afterCost = spend(wallet, chest.cost);
  if (!afterCost) return { ok: false, message: 'Not enough gems yet.' };

  const owned = new Set(unlocks.map((u) => u.id));
  const result = openChest(chest, owned);
  const next = applyReward(afterCost, { coins: result.coins, gems: 0, stars: 0 });
  await db.wallet.put(next);
  if (result.itemId) await db.unlocks.put({ id: result.itemId, at: Date.now(), source: 'chest' });
  set({ wallet: next });
  await refresh();
  return { ok: true, itemId: result.itemId, coins: result.coins };
}

/**
 * Unlocks a coin/gem-gated quest (currently only used by Sexy Time's `unlockCost`
 * activities). Same mechanism as buying a shop item — earned currency only, one-time,
 * recorded in the same `unlocks` table so `owns()` and the suggestion engine's
 * ownership filter both just work without any special-casing.
 */
export async function unlockQuest(questId: string, cost: { coins?: number; gems?: number }): Promise<{ ok: boolean; message?: string }> {
  const { wallet } = state;
  if (!wallet) return { ok: false };
  if (owns(questId)) return { ok: true };

  const next = spend(wallet, cost);
  if (!next) return { ok: false, message: 'Not enough yet. It will keep.' };

  await db.wallet.put(next);
  await db.unlocks.put({ id: questId, at: Date.now(), source: 'shop' });
  set({ wallet: next });
  await refresh();
  return { ok: true };
}

/* ------------------------------------------------------------------ *
 * Card collection / gacha pulls
 * ------------------------------------------------------------------ */

/** How many pulls since the last epic-or-better, read from recent pull history —
 *  this drives the pity floor in game/gacha.ts. */
export function pullsSinceEpicOrBetter(): number {
  let count = 0;
  // state.pulls is already ordered most-recent-first.
  for (const p of state.pulls) {
    if (p.rarity === 'epic' || p.rarity === 'legendary') break;
    count += 1;
  }
  return count;
}

export interface PullOutcome {
  ok: boolean;
  message?: string;
  card?: CardDefinition;
  rarity?: Rarity;
  wasDuplicate?: boolean;
  refundCoins?: number;
}

/**
 * Spends currency for one pull. Gated by crisis mode exactly like the rest of the
 * reward economy: `isCrisis()` blocks it outright, same function, same rule, no
 * exception carved out for this feature. A duplicate never returns empty-handed — it
 * converts to coins on the spot, applied in the same transaction as the pull itself.
 */
export async function pullCard(): Promise<PullOutcome> {
  const { wallet, safety } = state;
  if (!wallet || !safety) return { ok: false };
  if (isCrisis(safety.level)) {
    return { ok: false, message: 'This is paused for now — nothing about this is more important than you right now.' };
  }

  const afterCost = spend(wallet, PULL_COST);
  if (!afterCost) return { ok: false, message: 'Not enough gems yet. It will keep.' };

  const ownedIds = new Set(state.cardStates.filter((c) => c.isUnlocked).map((c) => c.id));
  const result = pull(pullsSinceEpicOrBetter(), ownedIds);

  let wallet2 = afterCost;
  let refundCoins = 0;
  if (result.wasDuplicate) {
    refundCoins = DUPLICATE_REFUND[result.rarity];
    wallet2 = applyReward(wallet2, { coins: refundCoins, gems: 0, stars: 0 });
  }

  const day = toDayKey();
  await db.pulls.add({ at: Date.now(), day, cardId: result.card.id, rarity: result.rarity, wasDuplicate: result.wasDuplicate });

  const existing = await db.cardStates.get(result.card.id);
  await db.cardStates.put({
    id: result.card.id,
    isUnlocked: true,
    dateUnlocked: existing?.dateUnlocked ?? Date.now(),
    copiesOwned: (existing?.copiesOwned ?? 0) + 1,
  });

  await db.wallet.put(wallet2);
  set({ wallet: wallet2, lastReward: refundCoins ? { coins: refundCoins, gems: 0, at: Date.now() } : state.lastReward });
  await refresh();

  return {
    ok: true,
    card: result.card,
    rarity: result.rarity,
    wasDuplicate: result.wasDuplicate,
    refundCoins,
  };
}

export function ownedCardIds(): Set<string> {
  return new Set(state.cardStates.filter((c) => c.isUnlocked).map((c) => c.id));
}

/* ------------------------------------------------------------------ *
 * Privacy lock
 * ------------------------------------------------------------------ */

/** Sets or changes the PIN. Only the hash is ever stored — see safety/pin.ts. */
export async function setPin(pin: string): Promise<void> {
  const hash = await hashPin(pin);
  await saveSettings({ pinEnabled: true, pinHash: hash });
}

export async function disablePin(): Promise<void> {
  await saveSettings({ pinEnabled: false, pinHash: null });
}

/** Checks a PIN attempt and, if correct, unlocks the app for the rest of this launch. */
export async function unlockWithPin(pin: string): Promise<boolean> {
  const hash = state.settings?.pinHash;
  if (!hash) return true; // no PIN set — nothing to unlock
  const ok = await verifyPinHash(pin, hash);
  if (ok) set({ locked: false });
  return ok;
}

/* ------------------------------------------------------------------ *
 * Watch For check-ins
 * ------------------------------------------------------------------ */

/**
 * Records one "have you noticed...?" answer. Paid the same participation reward no
 * matter what's answered — "no" pays exactly what "yes" pays — so there is no reward
 * incentive anywhere in this flow to answer anything but honestly.
 */
export async function recordWatchForCheckIn(patternId: string, value: WatchForValue): Promise<void> {
  await db.watchForCheckIns.add({ at: Date.now(), day: toDayKey(), patternId, value });
  await awardParticipation(`watch-for:${patternId}`, 6);
  await refresh();
}

/* ------------------------------------------------------------------ *
 * Development tip rotation
 * ------------------------------------------------------------------ */

export async function recordShownTip(tipId: string): Promise<void> {
  await db.shownDevelopmentTips.add({ tipId, shownAt: Date.now() });
  await refresh();
}

/* ------------------------------------------------------------------ *
 * Sexy Time preferences
 * ------------------------------------------------------------------ */

/**
 * Records one answer on the preference checklist. A "no" here is permanent and
 * absolute — it is read directly by the suggestion engine's hard exclusion filter and
 * never softened, scored around, or asked again. Answering earns the same small
 * participation reward as any other honest check-in; the answer itself never does.
 */
export async function recordIntimacyPreference(itemId: string, value: PreferenceValue): Promise<void> {
  await db.intimacyPreferences.put({ id: itemId, value, at: Date.now() });
  await awardParticipation(`intimacy-pref:${itemId}`, 4);
  await refresh();
}

export function intimacyExcludedItems(): Set<string> {
  const excluded = new Set<string>();
  for (const p of state.intimacyPreferences) if (p.value === 'no') excluded.add(p.id);
  return excluded;
}

export function intimacyInterestedItems(): Set<string> {
  const interested = new Set<string>();
  for (const p of state.intimacyPreferences) if (p.value === 'yes' || p.value === 'curious') interested.add(p.id);
  return interested;
}

/* ------------------------------------------------------------------ *
 * Local engagement events and child activities
 * ------------------------------------------------------------------ */

/**
 * Records a single, minimal local event — used only so Trends can say things like
 * "you used Conflict Reset three times this month" without a general analytics table.
 * No metadata beyond type, timestamp and day; nothing here ever leaves the device.
 */
export async function logEvent(type: LocalEventType): Promise<void> {
  await db.localEvents.add({ type, at: Date.now(), day: toDayKey() });
  await refresh();
}

/**
 * Marks one "Do you know me?" round as finished. Pays the same small participation
 * reward every other quest pays for showing up — the round's actual answers are
 * never stored, so this is the only trace it leaves.
 */
export async function completeGuessGameRound(): Promise<void> {
  await db.localEvents.add({ type: 'connection-guess-game', at: Date.now(), day: toDayKey() });
  await awardParticipation('connection-guess-game', 10);
  await refresh();
}

/** Shared by Would You Rather, Desire Cards, and Connection Challenges — reaching the
 *  end of a shuffle-round in any of the three pays the same small participation
 *  reward as everything else. */
export async function completeSexySubgame(type: 'sexy-would-you-rather' | 'sexy-desire-cards' | 'sexy-challenges'): Promise<void> {
  await db.localEvents.add({ type, at: Date.now(), day: toDayKey() });
  await awardParticipation(type, 8);
  await refresh();
}

/**
 * Marks one closeness-question set as finished. Nothing either person said is ever
 * stored — this only records that the set was completed, so the reward can be paid
 * and so the set can show as done next time. A set can be replayed any time; there's
 * no rule against going through it again.
 */
export async function completeClosenessSet(set: 1 | 2 | 3): Promise<void> {
  const type = (`closeness-set-${set}`) as LocalEventType;
  const reward = CLOSENESS_SET_REWARD[set];
  await db.localEvents.add({ type, at: Date.now(), day: toDayKey() });
  await awardParticipation(`closeness-set-${set}`, reward.coins, reward.gems);
  await refresh();
}

export function closenessSetsCompleted(): Set<1 | 2 | 3> {
  const done = new Set<1 | 2 | 3>();
  for (const e of state.localEvents) {
    if (e.type === 'closeness-set-1') done.add(1);
    if (e.type === 'closeness-set-2') done.add(2);
    if (e.type === 'closeness-set-3') done.add(3);
  }
  return done;
}

/**
 * Records a completed child-development activity and pays the same small
 * participation reward as anything else in the app. There is no streak, no "on
 * track" flag, and nothing here is ever compared between children or against a norm.
 */
export async function recordChildActivity(activityId: string, childId: string): Promise<void> {
  await db.completedActivities.add({ activityId, childId, at: Date.now(), day: toDayKey() });
  await awardParticipation(`child-activity:${activityId}`, 8);
  await refresh();
}

/* ------------------------------------------------------------------ *
 * Derived helpers
 * ------------------------------------------------------------------ */

export function currentStage(): ReturnType<typeof stageForWeeks> {
  const p = state.profile;
  if (!p || p.children.length === 0) return 'any';
  const youngest = [...p.children].sort((a, b) => b.birthday.localeCompare(a.birthday))[0];
  return stageForWeeks(weeksSince(youngest.birthday));
}

export function todayWeather(): WeatherId | null {
  const key = toDayKey();
  return state.weather.find((w) => w.day === key)?.weather ?? null;
}

export function owns(itemId: string): boolean {
  return state.unlocks.some((u) => u.id === itemId);
}

/**
 * The guide currently active always counts as owned, even with no `unlocks` row for
 * it — this grandfathers in the guide chosen at onboarding (and any switch to a guide
 * already owned) without needing a migration or a write at onboarding time.
 */
export function ownsGuide(guideId: string): boolean {
  return state.profile?.guideId === guideId || owns(`guide-${guideId}`);
}

/**
 * Switches the active guide. Free and instant among guides already owned — including
 * the one chosen at onboarding, which is always free. Switching to a new one costs
 * GUIDE_UNLOCK_COST once; after that it's owned permanently, same as any shop item.
 */
export async function switchGuide(
  guideId: GuideId,
  cost: { coins?: number; gems?: number },
): Promise<{ ok: boolean; message?: string }> {
  const { profile, wallet } = state;
  if (!profile || !wallet) return { ok: false };
  if (profile.guideId === guideId) return { ok: true };

  if (ownsGuide(guideId)) {
    await saveProfile({ guideId });
    return { ok: true };
  }

  const next = spend(wallet, cost);
  if (!next) return { ok: false, message: 'Not enough yet. It will keep.' };

  await db.wallet.put(next);
  await db.unlocks.put({ id: `guide-${guideId}`, at: Date.now(), source: 'shop' });
  set({ wallet: next });
  await saveProfile({ guideId });
  await refresh();
  return { ok: true };
}
