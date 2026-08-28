import { describe, expect, it } from 'vitest';
import {
  addDays,
  daysBetween,
  isAnniversary,
  isLeapYear,
  isMonthMark,
  isValidDayKey,
  monthsSince,
  recentDays,
  toDayKey,
  weeksSince,
  yearsSince,
} from '../src/util/date';

describe('day keys', () => {
  it('formats the local calendar day, not UTC', () => {
    const d = new Date(2026, 0, 1, 23, 30); // 11:30pm local on New Year's Day
    expect(toDayKey(d)).toBe('2026-01-01');
  });

  it('validates real dates only', () => {
    expect(isValidDayKey('2026-02-29')).toBe(false);
    expect(isValidDayKey('2024-02-29')).toBe(true);
    expect(isValidDayKey('2026-13-01')).toBe(false);
    expect(isValidDayKey('nope')).toBe(false);
  });

  it('adds days across month and year ends', () => {
    expect(addDays('2025-12-31', 1)).toBe('2026-01-01');
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
  });

  it('counts whole days between local days regardless of DST', () => {
    // Spans the northern-hemisphere spring clock change in most timezones.
    expect(daysBetween('2026-03-01', '2026-04-01')).toBe(31);
    expect(daysBetween('2026-04-01', '2026-03-01')).toBe(-31);
  });
});

describe('leap years', () => {
  it('follows the Gregorian rule', () => {
    expect(isLeapYear(2024)).toBe(true);
    expect(isLeapYear(2025)).toBe(false);
    expect(isLeapYear(1900)).toBe(false);
    expect(isLeapYear(2000)).toBe(true);
  });

  it('never skips a 29 February birthday', () => {
    expect(isAnniversary('2024-02-29', '2028-02-29')).toBe(true);
    expect(isAnniversary('2024-02-29', '2026-02-28')).toBe(true); // observed
    expect(isAnniversary('2024-02-29', '2026-03-01')).toBe(false);
  });
});

describe('ages', () => {
  it('counts completed months by calendar, not by 30-day blocks', () => {
    expect(monthsSince('2026-01-31', '2026-02-28')).toBe(0);
    expect(monthsSince('2026-01-31', '2026-03-31')).toBe(2);
    expect(monthsSince('2025-08-15', '2026-08-14')).toBe(11);
  });

  it('counts whole years', () => {
    expect(yearsSince('2024-06-01', '2026-05-31')).toBe(1);
    expect(yearsSince('2024-06-01', '2026-06-01')).toBe(2);
  });

  it('counts weeks since birth', () => {
    expect(weeksSince('2026-01-01', '2026-01-15')).toBe(2);
  });
});

describe('month marks', () => {
  it('fires on the same day number each month', () => {
    expect(isMonthMark('2026-01-14', '2026-04-14')).toBe(true);
    expect(isMonthMark('2026-01-14', '2026-04-15')).toBe(false);
  });

  it('falls back to the last day of short months', () => {
    expect(isMonthMark('2026-01-31', '2026-02-28')).toBe(true);
    expect(isMonthMark('2026-01-31', '2026-04-30')).toBe(true);
  });
});

describe('recent days', () => {
  it('returns n days ending today, oldest first', () => {
    const days = recentDays(7, '2026-05-10');
    expect(days).toHaveLength(7);
    expect(days[0]).toBe('2026-05-04');
    expect(days[6]).toBe('2026-05-10');
  });
});
