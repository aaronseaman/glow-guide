/**
 * All dates in Glow Guide are *local calendar days*, never UTC instants. A mother in
 * Auckland who logs a check-in at 11pm must not see it move to tomorrow, and a birthday
 * on 29 February must still be celebrated in non-leap years.
 *
 * Day keys are the string "YYYY-MM-DD" in the device's own timezone.
 */

export function toDayKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function fromDayKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function isValidDayKey(key: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return false;
  const [y, m, d] = key.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

export function addDays(key: string, n: number): string {
  const d = fromDayKey(key);
  d.setDate(d.getDate() + n);
  return toDayKey(d);
}

/** Whole days between two local calendar days, sign-aware, DST-safe. */
export function daysBetween(a: string, b: string): number {
  const start = fromDayKey(a);
  const end = fromDayKey(b);
  const MS = 86_400_000;
  return Math.round((end.getTime() - start.getTime()) / MS);
}

export function weeksSince(birthday: string, today: string = toDayKey()): number {
  return Math.floor(daysBetween(birthday, today) / 7);
}

/** Completed months, counting by calendar not by 30-day blocks. */
export function monthsSince(birthday: string, today: string = toDayKey()): number {
  const b = fromDayKey(birthday);
  const t = fromDayKey(today);
  let months = (t.getFullYear() - b.getFullYear()) * 12 + (t.getMonth() - b.getMonth());
  if (t.getDate() < b.getDate()) months -= 1;
  return Math.max(0, months);
}

export function yearsSince(birthday: string, today: string = toDayKey()): number {
  return Math.floor(monthsSince(birthday, today) / 12);
}

/**
 * True when `today` is the anniversary of `birthday`.
 * 29 February anniversaries are observed on 28 February in non-leap years, so they are
 * never silently skipped.
 */
export function isAnniversary(birthday: string, today: string = toDayKey()): boolean {
  if (!isValidDayKey(birthday) || !isValidDayKey(today)) return false;
  const [, bm, bd] = birthday.split('-').map(Number);
  const [ty, tm, td] = today.split('-').map(Number);
  if (bm === tm && bd === td) return true;
  if (bm === 2 && bd === 29 && tm === 2 && td === 28 && !isLeapYear(ty)) return true;
  return false;
}

export function isLeapYear(y: number): boolean {
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}

/** True on the exact monthly anniversary of a birth (the "3 months old today" moment). */
export function isMonthMark(birthday: string, today: string = toDayKey()): boolean {
  if (!isValidDayKey(birthday) || !isValidDayKey(today)) return false;
  const [, , bd] = birthday.split('-').map(Number);
  const [ty, tm, td] = today.split('-').map(Number);
  if (td === bd) return true;
  // Months without a 29th/30th/31st: observe on the final day of that month.
  const lastDay = new Date(ty, tm, 0).getDate();
  return bd > lastDay && td === lastDay;
}

export type PartOfDay = 'morning' | 'afternoon' | 'evening' | 'night';

export function partOfDay(d: Date = new Date()): PartOfDay {
  const h = d.getHours();
  if (h < 5) return 'night';
  if (h < 12) return 'morning';
  if (h < 18) return 'afternoon';
  if (h < 22) return 'evening';
  return 'night';
}

export function formatDayLabel(key: string): string {
  return fromDayKey(key).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
}

/** The last `n` day keys ending today, oldest first. Used by the seven-day garden. */
export function recentDays(n: number, today: string = toDayKey()): string[] {
  return Array.from({ length: n }, (_, i) => addDays(today, i - (n - 1)));
}
