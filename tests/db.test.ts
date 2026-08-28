import { beforeEach, describe, expect, it } from 'vitest';
import {
  deleteActivityHistory,
  deleteEverything,
  ensureSeeded,
  exportAll,
  GlowDB,
  importAll,
  ImportError,
  resetRewards,
} from '../src/db/db';

let db: GlowDB;

beforeEach(async () => {
  db = new GlowDB(`test-${Math.random().toString(36).slice(2)}`);
  await db.open();
  await ensureSeeded(db);
});

describe('first run', () => {
  it('seeds exactly one of each singleton row', async () => {
    expect(await db.profile.count()).toBe(1);
    expect(await db.settings.count()).toBe(1);
    expect(await db.wallet.count()).toBe(1);
    expect(await db.safety.count()).toBe(1);
  });

  it('is idempotent', async () => {
    await ensureSeeded(db);
    await ensureSeeded(db);
    expect(await db.profile.count()).toBe(1);
  });

  it('starts with the profile incomplete and mojo off', async () => {
    expect((await db.profile.get('me'))?.profileCompleted).toBe(false);
    expect((await db.settings.get('settings'))?.mojoEnabled).toBe(false);
  });

  it('allows several children and no partner', async () => {
    await db.profile.put({
      id: 'me',
      name: 'Sam',
      children: [
        { id: 'a', name: 'Rae', birthday: '2025-04-02' },
        { id: 'b', name: 'Wren', birthday: '2023-01-19' },
      ],
      guideId: 'maple',
      profileCompleted: true,
      theme: 'dawn',
      createdAt: Date.now(),
    });
    const p = await db.profile.get('me');
    expect(p?.children).toHaveLength(2);
    expect(p?.partner).toBeUndefined();
  });
});

describe('export and import', () => {
  it('round-trips everything', async () => {
    await db.attempts.add({
      at: Date.now(),
      day: '2026-05-01',
      questId: 'body-water-glass',
      needId: 'body',
      outcome: 'completed',
      helpfulness: 'yes',
      minutesOffered: 0.5,
    });
    await db.wallet.put({ id: 'wallet', coins: 42, gems: 3, stars: 9, lifetimeCoins: 42, lifetimeGems: 3 });

    const bundle = await exportAll(db);
    expect(bundle.attempts).toHaveLength(1);

    const other = new GlowDB(`test-${Math.random().toString(36).slice(2)}`);
    await other.open();
    await importAll(bundle, other);

    expect((await other.wallet.get('wallet'))?.coins).toBe(42);
    expect(await other.attempts.count()).toBe(1);
  });

  it('refuses a file that is not a Glow Guide export', async () => {
    await expect(importAll({ hello: 'world' }, db)).rejects.toBeInstanceOf(ImportError);
  });

  it('refuses an export from a newer version', async () => {
    const bundle = await exportAll(db);
    await expect(importAll({ ...bundle, schemaVersion: 999 }, db)).rejects.toBeInstanceOf(ImportError);
  });
});

describe('deletion controls', () => {
  it('deletes activity history but keeps the world', async () => {
    await db.attempts.add({
      at: Date.now(), day: '2026-05-01', questId: 'q', needId: 'me',
      outcome: 'completed', helpfulness: 'yes', minutesOffered: null,
    });
    await db.unlocks.put({ id: 'garden-primroses', at: Date.now(), source: 'shop' });

    await deleteActivityHistory(db);

    expect(await db.attempts.count()).toBe(0);
    expect(await db.unlocks.count()).toBe(1);
    expect(await db.profile.count()).toBe(1);
  });

  it('resets rewards but preserves earned stars', async () => {
    await db.wallet.put({ id: 'wallet', coins: 500, gems: 20, stars: 31, lifetimeCoins: 500, lifetimeGems: 20 });
    await db.unlocks.put({ id: 'sky-dawn', at: Date.now(), source: 'shop' });

    await resetRewards(db);

    const w = await db.wallet.get('wallet');
    expect(w?.coins).toBe(0);
    expect(w?.stars).toBe(31);
    expect(await db.unlocks.count()).toBe(0);
  });

  it('deletes everything and comes back seeded', async () => {
    await db.attempts.add({
      at: Date.now(), day: '2026-05-01', questId: 'q', needId: 'me',
      outcome: 'completed', helpfulness: 'yes', minutesOffered: null,
    });
    await deleteEverything(db);
    expect(await db.attempts.count()).toBe(0);
    expect((await db.profile.get('me'))?.profileCompleted).toBe(false);
  });
});
