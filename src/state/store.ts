import { useSyncExternalStore } from 'preact/compat';
import { db, ensureSeeded } from '../db/db';
import type {
  Attempt,
  DayLog,
  Helpfulness,
  InsightRecord,
  MemoryEntry,
  MojoState,
  NeedId,
  Profile,
  SafetyState,
  ScreeningEntry,
  Settings,
  Unlock,
  Wallet,
  WeatherEntry,
  WeatherId,
} from '../db/types';
import type { AttemptOutcome } from '../db/types';
import { CELEBRATIONS, fillTemplate } from '../content/celebrations';
import { INSIGHT_RULES } from '../content/insightRules';
import { NEEDS_BY_ID } from '../content/needs';
import { scanText } from '../content/safetyRules';
import { CATALOGUE_BY_ID, type ChestDefinition, openChest } from '../game/catalogue';
import { applyReward, calculateReward, isCrisis, spend } from '../game/rewards';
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
  set({ ready: true });
}

export async function refresh(): Promise<void> {
  const [profile, settings, wallet, safety, mojo, attempts, weather, screenings, unlocks, insights, memories] =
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
  set({ wallet: next });

  await grantMilestones();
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
