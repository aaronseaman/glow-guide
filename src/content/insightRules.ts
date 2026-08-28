import type { Attempt, NeedId, WeatherEntry } from '../db/types';

/**
 * "What helps me" is built entirely from the mother's own reflections. Rules fire only
 * with enough evidence, and every insight is phrased as an observation she can reject.
 */
export interface InsightRule {
  id: string;
  minEvidence: number;
  evaluate(input: InsightInput): string | null;
}

export interface InsightInput {
  attempts: Attempt[];
  weather: WeatherEntry[];
  needLabel(id: NeedId): string;
  questTitle(id: string): string;
}

const HELPED = new Set(['yes', 'a-little']);

function byQuest(attempts: Attempt[]) {
  const map = new Map<string, { helped: number; total: number }>();
  for (const a of attempts) {
    if (a.helpfulness === 'unanswered') continue;
    const row = map.get(a.questId) ?? { helped: 0, total: 0 };
    row.total += 1;
    if (HELPED.has(a.helpfulness)) row.helped += 1;
    map.set(a.questId, row);
  }
  return map;
}

export const INSIGHT_RULES: InsightRule[] = [
  {
    id: 'top-helper',
    minEvidence: 6,
    evaluate({ attempts, questTitle }) {
      const map = byQuest(attempts);
      let best: { id: string; rate: number; total: number } | null = null;
      for (const [id, row] of map) {
        if (row.total < 3) continue;
        const rate = row.helped / row.total;
        if (!best || rate > best.rate) best = { id, rate, total: row.total };
      }
      if (!best || best.rate < 0.66) return null;
      return `"${questTitle(best.id)}" has helped you most times you tried it. Worth reaching for on a bad day.`;
    },
  },
  {
    id: 'unhelpful',
    minEvidence: 6,
    evaluate({ attempts, questTitle }) {
      const map = byQuest(attempts);
      for (const [id, row] of map) {
        if (row.total >= 3 && row.helped === 0) {
          return `"${questTitle(id)}" has not landed for you. I’ll stop offering it.`;
        }
      }
      return null;
    },
  },
  {
    id: 'need-that-works',
    minEvidence: 10,
    evaluate({ attempts, needLabel }) {
      const tally = new Map<NeedId, { helped: number; total: number }>();
      for (const a of attempts) {
        if (a.helpfulness === 'unanswered') continue;
        const row = tally.get(a.needId) ?? { helped: 0, total: 0 };
        row.total += 1;
        if (HELPED.has(a.helpfulness)) row.helped += 1;
        tally.set(a.needId, row);
      }
      let best: { id: NeedId; rate: number } | null = null;
      for (const [id, row] of tally) {
        if (row.total < 4) continue;
        const rate = row.helped / row.total;
        if (!best || rate > best.rate) best = { id, rate };
      }
      if (!best || best.rate < 0.6) return null;
      return `Tending ${needLabel(best.id)} tends to shift things for you more than the rest.`;
    },
  },
  {
    id: 'shortest-works',
    minEvidence: 8,
    evaluate({ attempts }) {
      const short = attempts.filter((a) => (a.minutesOffered ?? 99) <= 2 && a.helpfulness !== 'unanswered');
      const long = attempts.filter((a) => (a.minutesOffered ?? 0) >= 5 && a.helpfulness !== 'unanswered');
      if (short.length < 3 || long.length < 3) return null;
      const rate = (xs: Attempt[]) => xs.filter((a) => HELPED.has(a.helpfulness)).length / xs.length;
      if (rate(short) > rate(long) + 0.2) {
        return 'Short things work better for you than long ones. That is a preference, not a limitation.';
      }
      return null;
    },
  },
  {
    id: 'showed-up-heavy',
    minEvidence: 5,
    evaluate({ weather }) {
      const heavy = weather.filter((w) => w.weather === 'heavy' || w.weather === 'stormy');
      if (heavy.length < 5) return null;
      return `You have opened this on ${heavy.length} genuinely hard days. That is the pattern worth noticing.`;
    },
  },
];
