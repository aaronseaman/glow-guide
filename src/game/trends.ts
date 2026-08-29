import type { Attempt, LocalEvent, WeatherEntry, WeatherId } from '../db/types';
import { addDays, daysBetween, toDayKey } from '../util/date';

/** A rough, ordered numeric read of weather for charting only — never shown as a
 *  score, never stored, and never treated as more precise than it is. */
const WEATHER_SCORE: Record<WeatherId, number> = {
  stormy: 1,
  numb: 2,
  heavy: 2.5,
  soft: 3.5,
  bright: 4.5,
};

export interface WeekBucket {
  weekStart: string; // YYYY-MM-DD, the Monday-ish start of the bucket
  avgWeather: number | null;
  checkIns: number;
  attemptsCompleted: number;
  relationshipOrCommunicationActivity: boolean;
}

/** Buckets the last `weeks` seven-day windows, oldest first, ending today. */
export function weeklyBuckets(
  weeks: number,
  weather: WeatherEntry[],
  attempts: Attempt[],
  events: LocalEvent[],
  today: string = toDayKey(),
): WeekBucket[] {
  const buckets: WeekBucket[] = [];
  for (let i = weeks - 1; i >= 0; i--) {
    const end = addDays(today, -7 * i);
    const start = addDays(end, -6);
    const inRange = (day: string) => daysBetween(start, day) >= 0 && daysBetween(day, end) >= 0;

    const weekWeather = weather.filter((w) => inRange(w.day));
    const avgWeather =
      weekWeather.length === 0
        ? null
        : weekWeather.reduce((sum, w) => sum + WEATHER_SCORE[w.weather], 0) / weekWeather.length;

    const weekAttempts = attempts.filter((a) => inRange(a.day));
    const relOrComm =
      weekAttempts.some((a) => a.needId === 'us') ||
      events.some(
        (e) =>
          inRange(e.day) &&
          (e.type === 'communication-help-me-say-this' || e.type === 'communication-conflict-reset'),
      );

    buckets.push({
      weekStart: start,
      avgWeather,
      checkIns: weekWeather.length,
      attemptsCompleted: weekAttempts.filter((a) => a.outcome === 'completed').length,
      relationshipOrCommunicationActivity: relOrComm,
    });
  }
  return buckets;
}

/** Fewest weeks-with-activity needed before a correlation note is shown at all. */
const MIN_WEEKS_FOR_CORRELATION = 3;

/**
 * A single, deliberately cautious observation — never a claim of cause. Returns null
 * until there is enough of both kinds of week to say anything meaningful, mirroring the
 * evidence threshold pattern in content/insightRules.ts.
 */
export function connectionCorrelationNote(buckets: WeekBucket[]): string | null {
  const withActivity = buckets.filter((b) => b.relationshipOrCommunicationActivity && b.avgWeather !== null);
  const without = buckets.filter((b) => !b.relationshipOrCommunicationActivity && b.avgWeather !== null);
  if (withActivity.length < MIN_WEEKS_FOR_CORRELATION || without.length < MIN_WEEKS_FOR_CORRELATION) return null;

  const avg = (xs: WeekBucket[]) => xs.reduce((s, b) => s + (b.avgWeather ?? 0), 0) / xs.length;
  const a = avg(withActivity);
  const b = avg(without);
  if (a - b < 0.4) return null; // not a meaningful enough gap to say anything

  return 'Your reported weather has tended to be a little brighter during weeks when you used a relationship or communication tool. That\u2019s a pattern in your own numbers, not a promise about what caused what.';
}

/** Plain, neutral engagement summary — no streaks, no scores, no comparison. */
export function checkInFrequencySummary(weather: WeatherEntry[], days: number, today: string = toDayKey()): string {
  const since = addDays(today, -(days - 1));
  const count = weather.filter((w) => daysBetween(since, w.day) >= 0).length;
  if (count === 0) return `No check-ins logged in the last ${days} days. That's fine — they're here whenever you want them.`;
  return `You checked in ${count} time${count === 1 ? '' : 's'} over the last ${days} days.`;
}

export function eventCountSince(events: LocalEvent[], type: LocalEvent['type'], days: number, today: string = toDayKey()): number {
  const since = addDays(today, -(days - 1));
  return events.filter((e) => e.type === type && daysBetween(since, e.day) >= 0).length;
}

export interface DayActivity {
  day: string;
  /** Total honest interactions that day — weather logged plus quests/activities tried.
   *  Never a "good day / bad day" score, just presence and amount of showing up. */
  count: number;
}

/** One entry per day for the last `days` days, oldest first — the raw material for a
 *  calendar-style view. A day with count 0 is simply a day with nothing logged, never
 *  flagged or coloured as a problem. */
export function dailyActivity(weather: WeatherEntry[], attempts: Attempt[], days: number, today: string = toDayKey()): DayActivity[] {
  const counts = new Map<string, number>();
  for (const w of weather) counts.set(w.day, (counts.get(w.day) ?? 0) + 1);
  for (const a of attempts) counts.set(a.day, (counts.get(a.day) ?? 0) + 1);

  const out: DayActivity[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const day = addDays(today, -i);
    out.push({ day, count: counts.get(day) ?? 0 });
  }
  return out;
}
