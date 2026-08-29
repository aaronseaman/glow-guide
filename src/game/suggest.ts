import { BABY_ACTIVITIES } from '../content/babyActivities';
import { CBT_EXPERIMENTS } from '../content/cbtExperiments';
import { INTIMACY_ACTIVITIES } from '../content/intimacyActivities';
import { MOJO_QUESTS } from '../content/mojoQuests';
import { CORE_QUESTS, type Energy, type Quest } from '../content/quests';
import { RELATIONSHIP_QUESTS } from '../content/relationshipQuests';
import type { Attempt, NeedId, PostpartumStage } from '../db/types';

export const ALL_QUESTS: Quest[] = [
  ...CORE_QUESTS,
  ...CBT_EXPERIMENTS,
  ...BABY_ACTIVITIES,
  ...RELATIONSHIP_QUESTS,
  ...MOJO_QUESTS,
  ...INTIMACY_ACTIVITIES,
];

export const QUESTS_BY_ID = new Map(ALL_QUESTS.map((q) => [q.id, q]));

const ENERGY_ORDER: Record<Energy, number> = { lowest: 0, low: 1, medium: 2 };

export interface SuggestContext {
  needId: NeedId;
  stage: PostpartumStage;
  energyCeiling: Energy;
  hasPartner: boolean;
  partnerContentEnabled: boolean;
  mojoEnabled: boolean;
  /** Minutes the mother said she has, from the "Give me a win" ladder. null = no limit. */
  minutesAvailable: number | null;
  attempts: Attempt[];
  count: number;
  /** Quests already shown in this sitting, so "give me something easier" moves on. */
  exclude?: Set<string>;
  /**
   * Preference-checklist item ids marked "no" (see intimacyPreferenceItems.ts). Any
   * quest tagged with one of these in `categoryTags` is removed entirely — a hard
   * boundary, not a scoring nudge, and never re-surfaced even with "give me something
   * easier".
   */
  excludedItems?: Set<string>;
  /** Item ids the mother is interested in — used only to bias scoring upward, never to gate. */
  interestedItems?: Set<string>;
  /** Ids of quests already unlocked (from db.unlocks). Anything with `unlockCost` that
   *  is not in this set is filtered out entirely — it simply isn't offered until bought,
   *  same as an unpurchased shop item never appearing in the garden. */
  owned?: Set<string>;
  rnd?: () => number;
}

interface Scored {
  quest: Quest;
  score: number;
}

/**
 * Selection is a filter followed by a soft score. The scoring exists to make suggestions
 * feel personal, never to gate content: anything that passes the filter can appear.
 */
export function suggestQuests(ctx: SuggestContext): Quest[] {
  const rnd = ctx.rnd ?? Math.random;
  const eligible = ALL_QUESTS.filter((q) => isEligible(q, ctx));
  const history = summarise(ctx.attempts);

  const scored: Scored[] = eligible.map((quest) => {
    let score = 0;

    // Things she has said helped, weighted up.
    const h = history.get(quest.id);
    if (h) {
      score += h.helped * 3;
      score -= h.notHelped * 2;
      // Recently attempted: push down so the same quest is not offered daily.
      score -= Math.max(0, 4 - h.daysSinceLast) * 2;
    } else {
      score += 1.5; // mild novelty bonus
    }

    // Prefer things that fit the time she actually has.
    if (ctx.minutesAvailable !== null) {
      const slack = ctx.minutesAvailable - quest.minutes;
      score += slack >= 0 ? 2 - Math.min(2, slack / 5) : -6;
    }

    // Gentler options rank higher when the ceiling is low.
    score += (ENERGY_ORDER[ctx.energyCeiling] - ENERGY_ORDER[quest.energy]) * 0.5;

    // A category she marked yes/curious about ranks up, but this is only ever a nudge —
    // the hard exclusion for "no" categories already happened in isEligible().
    if (ctx.interestedItems && quest.categoryTags?.some((t) => ctx.interestedItems!.has(t))) {
      score += 2;
    }

    score += rnd() * 1.5; // keeps repeated visits from feeling mechanical
    return { quest, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, ctx.count).map((s) => s.quest);
}

export function isEligible(q: Quest, ctx: SuggestContext): boolean {
  if (ctx.exclude?.has(q.id)) return false;
  if (!q.needTags.includes(ctx.needId)) return false;
  if (!q.stage.includes('any') && !q.stage.includes(ctx.stage)) return false;
  if (ENERGY_ORDER[q.energy] > ENERGY_ORDER[ctx.energyCeiling]) return false;
  if (q.requiresPartner && (!ctx.hasPartner || !ctx.partnerContentEnabled)) return false;
  if (q.requiresOptIn === 'mojo' && !ctx.mojoEnabled) return false;
  if (ctx.minutesAvailable !== null && q.minutes > ctx.minutesAvailable) return false;
  if (isRetired(q.id, ctx.attempts)) return false;
  // A "no" on any tagged category removes this quest permanently — checked before
  // anything else so it can never be scored back in.
  if (ctx.excludedItems?.size && q.categoryTags?.some((t) => ctx.excludedItems!.has(t))) return false;
  if (q.unlockCost && !ctx.owned?.has(q.id)) return false;
  return true;
}

/**
 * A quest is retired once the mother has said it made things worse. She was clear;
 * the app should not ask again.
 */
export function isRetired(questId: string, attempts: Attempt[]): boolean {
  return attempts.some((a) => a.questId === questId && a.helpfulness === 'worse');
}

interface HistoryRow {
  helped: number;
  notHelped: number;
  daysSinceLast: number;
}

function summarise(attempts: Attempt[]): Map<string, HistoryRow> {
  const now = Date.now();
  const map = new Map<string, HistoryRow>();
  for (const a of attempts) {
    const row = map.get(a.questId) ?? { helped: 0, notHelped: 0, daysSinceLast: 999 };
    if (a.helpfulness === 'yes') row.helped += 2;
    else if (a.helpfulness === 'a-little') row.helped += 1;
    else if (a.helpfulness === 'not-really') row.notHelped += 1;
    const days = Math.floor((now - a.at) / 86_400_000);
    row.daysSinceLast = Math.min(row.daysSinceLast, days);
    map.set(a.questId, row);
  }
  return map;
}

/** The "give me a win" ladder. Minutes offered, plus the honest bottom rung. */
export const WIN_LADDER = [
  { id: 'thirty-seconds', label: 'I have 30 seconds', minutes: 0.5 },
  { id: 'two-minutes', label: 'I have 2 minutes', minutes: 2 },
  { id: 'five-minutes', label: 'I have 5 minutes', minutes: 5 },
  { id: 'nothing', label: 'Nothing in me today', minutes: null },
] as const;
