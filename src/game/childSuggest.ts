import { activitiesForMonths, type ChildActivity } from '../content/developmentActivities';
import type { CompletedActivity } from '../db/types';

export interface ChildSuggestContext {
  months: number;
  completed: CompletedActivity[];
  childId: string;
  count: number;
  rnd?: () => number;
}

/**
 * Same shape as game/suggest.ts: filter to what's eligible, then a soft score to keep
 * repeat visits from feeling mechanical. Eligibility here is age range only — there is
 * no other gate, because nothing about this content needs one.
 */
export function suggestChildActivities(ctx: ChildSuggestContext): ChildActivity[] {
  const rnd = ctx.rnd ?? Math.random;
  const eligible = activitiesForMonths(ctx.months);
  const recent = recentlyCompletedIds(ctx.completed, ctx.childId);

  const scored = eligible.map((activity) => {
    let score = rnd() * 2;
    // Push down anything done in the last few days so the same suggestion doesn't
    // repeat daily — never excluded outright, since repeating a favourite is fine.
    const daysSince = recent.get(activity.id);
    if (daysSince !== undefined) score -= Math.max(0, 5 - daysSince) * 1.5;
    return { activity, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, ctx.count).map((s) => s.activity);
}

function recentlyCompletedIds(completed: CompletedActivity[], childId: string): Map<string, number> {
  const now = Date.now();
  const map = new Map<string, number>();
  for (const c of completed) {
    if (c.childId !== childId) continue;
    const days = Math.floor((now - c.at) / 86_400_000);
    const prev = map.get(c.activityId);
    if (prev === undefined || days < prev) map.set(c.activityId, days);
  }
  return map;
}

/**
 * Picks the least-recently-shown item from a list of currently-eligible "what you may
 * notice" windows (see content/childTimeline.ts), so the Growing card doesn't show the
 * same note every single time a mother has more than one window open for her child's
 * current age. Falls back to the first eligible window if none have been shown yet.
 */
export function pickLeastRecentlyShown<T extends { id: string }>(
  eligible: T[],
  shown: { tipId: string; shownAt: number }[],
): T | null {
  if (eligible.length === 0) return null;
  const lastShownAt = new Map<string, number>();
  for (const s of shown) {
    const prev = lastShownAt.get(s.tipId);
    if (prev === undefined || s.shownAt > prev) lastShownAt.set(s.tipId, s.shownAt);
  }
  let best = eligible[0];
  let bestAt = lastShownAt.get(best.id) ?? -1;
  for (const item of eligible) {
    const at = lastShownAt.get(item.id) ?? -1;
    if (at < bestAt) {
      best = item;
      bestAt = at;
    }
  }
  return best;
}
