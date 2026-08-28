import Dexie, { type Table } from 'dexie';
import type {
  Attempt,
  DayLog,
  ExportBundle,
  InsightRecord,
  MemoryEntry,
  MojoState,
  Profile,
  RewardEvent,
  SafetyState,
  ScreeningEntry,
  Settings,
  Unlock,
  Wallet,
  WeatherEntry,
} from './types';

export const SCHEMA_VERSION = 2;
export const APP_VERSION = '1.0.0';

/**
 * All state lives in one local database. Singleton tables (profile, settings, wallet,
 * safety, mojo) hold exactly one row with a fixed primary key, which keeps reads cheap
 * and makes export/import trivially symmetrical.
 */
export class GlowDB extends Dexie {
  profile!: Table<Profile, string>;
  settings!: Table<Settings, string>;
  wallet!: Table<Wallet, string>;
  safety!: Table<SafetyState, string>;
  mojo!: Table<MojoState, string>;
  weather!: Table<WeatherEntry, number>;
  screenings!: Table<ScreeningEntry, number>;
  attempts!: Table<Attempt, number>;
  rewards!: Table<RewardEvent, number>;
  unlocks!: Table<Unlock, string>;
  insights!: Table<InsightRecord, number>;
  memories!: Table<MemoryEntry, number>;
  days!: Table<DayLog, string>;

  constructor(name = 'glow-guide') {
    super(name);

    // v1 — first public schema.
    this.version(1).stores({
      profile: 'id',
      settings: 'id',
      wallet: 'id',
      safety: 'id',
      mojo: 'id',
      weather: '++id, day, at',
      screenings: '++id, at, instrument',
      attempts: '++id, day, at, questId, needId',
      rewards: '++id, day, at',
      unlocks: 'id, at',
      insights: '++id, at, ruleId',
      memories: '++id, day, at, kind',
      days: 'id',
    });

    // v2 — adds the region field so crisis resources match where the mother lives,
    // and backfills the constellation star count from existing reward history.
    this.version(2)
      .stores({
        profile: 'id',
        settings: 'id',
        wallet: 'id',
        safety: 'id',
        mojo: 'id',
        weather: '++id, day, at',
        screenings: '++id, at, instrument',
        attempts: '++id, day, at, questId, needId',
        rewards: '++id, day, at',
        unlocks: 'id, at',
        insights: '++id, at, ruleId',
        memories: '++id, day, at, kind',
        days: 'id',
      })
      .upgrade(async (tx) => {
        await tx
          .table('settings')
          .toCollection()
          .modify((s: Partial<Settings>) => {
            if (!s.region) s.region = 'other';
            if (typeof s.largeText !== 'boolean') s.largeText = false;
          });
        const rewardRows: RewardEvent[] = await tx.table('rewards').toArray();
        const stars = rewardRows.reduce((n, r) => n + (r.stars ?? 0), 0);
        await tx
          .table('wallet')
          .toCollection()
          .modify((w: Partial<Wallet>) => {
            if (typeof w.stars !== 'number') w.stars = stars;
          });
      });
  }
}

export const db = new GlowDB();

export function defaultProfile(): Profile {
  return {
    id: 'me',
    name: '',
    children: [],
    guideId: 'maple',
    profileCompleted: false,
    theme: 'dawn',
    createdAt: Date.now(),
  };
}

export function defaultSettings(): Settings {
  return {
    id: 'settings',
    mojoEnabled: false,
    partnerContentEnabled: true,
    reminderTime: null,
    gentleNudges: true,
    reducedMotion: false,
    largeText: false,
    crisisContacts: [],
    region: 'other',
    lastSeenVersion: APP_VERSION,
  };
}

export function defaultWallet(): Wallet {
  return { id: 'wallet', coins: 0, gems: 0, stars: 0, lifetimeCoins: 0, lifetimeGems: 0 };
}

export function defaultSafety(): SafetyState {
  return {
    id: 'safety',
    level: 'normal',
    since: Date.now(),
    reason: 'new install',
    partnerRisk: false,
    lastScreeningPromptAt: null,
    acknowledgedResourcesAt: null,
  };
}

export function defaultMojo(): MojoState {
  return { id: 'mojo', stageIndex: 0, pausedUntil: null, painReported: false };
}

/** Creates the singleton rows if this is a fresh install. Safe to call on every boot. */
export async function ensureSeeded(database: GlowDB = db): Promise<void> {
  await database.transaction(
    'rw',
    [database.profile, database.settings, database.wallet, database.safety, database.mojo],
    async () => {
      if (!(await database.profile.get('me'))) await database.profile.put(defaultProfile());
      if (!(await database.settings.get('settings'))) await database.settings.put(defaultSettings());
      if (!(await database.wallet.get('wallet'))) await database.wallet.put(defaultWallet());
      if (!(await database.safety.get('safety'))) await database.safety.put(defaultSafety());
      if (!(await database.mojo.get('mojo'))) await database.mojo.put(defaultMojo());
    },
  );
}

export async function exportAll(database: GlowDB = db): Promise<ExportBundle> {
  const [
    profile,
    settings,
    wallet,
    safety,
    mojo,
    weather,
    screenings,
    attempts,
    rewards,
    unlocks,
    insights,
    memories,
    days,
  ] = await Promise.all([
    database.profile.get('me'),
    database.settings.get('settings'),
    database.wallet.get('wallet'),
    database.safety.get('safety'),
    database.mojo.get('mojo'),
    database.weather.toArray(),
    database.screenings.toArray(),
    database.attempts.toArray(),
    database.rewards.toArray(),
    database.unlocks.toArray(),
    database.insights.toArray(),
    database.memories.toArray(),
    database.days.toArray(),
  ]);

  return {
    format: 'glow-guide-export',
    schemaVersion: SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    profile: profile ?? null,
    settings: settings ?? null,
    wallet: wallet ?? null,
    safety: safety ?? null,
    mojo: mojo ?? null,
    weather,
    screenings,
    attempts,
    rewards,
    unlocks,
    insights,
    memories,
    days,
  };
}

export class ImportError extends Error {}

/** Replaces the whole database with the contents of a previously exported file. */
export async function importAll(bundle: unknown, database: GlowDB = db): Promise<void> {
  const b = bundle as Partial<ExportBundle>;
  if (!b || b.format !== 'glow-guide-export') {
    throw new ImportError('That file is not a Glow Guide export.');
  }
  if (typeof b.schemaVersion !== 'number' || b.schemaVersion > SCHEMA_VERSION) {
    throw new ImportError('That export was made by a newer version of Glow Guide. Update the app first.');
  }

  await database.transaction('rw', database.tables, async () => {
    await Promise.all(database.tables.map((t) => t.clear()));
    if (b.profile) await database.profile.put(b.profile);
    if (b.settings) await database.settings.put({ ...defaultSettings(), ...b.settings });
    if (b.wallet) await database.wallet.put(b.wallet);
    if (b.safety) await database.safety.put(b.safety);
    if (b.mojo) await database.mojo.put(b.mojo);
    if (b.weather?.length) await database.weather.bulkPut(b.weather.map(stripId));
    if (b.screenings?.length) await database.screenings.bulkPut(b.screenings.map(stripId));
    if (b.attempts?.length) await database.attempts.bulkPut(b.attempts.map(stripId));
    if (b.rewards?.length) await database.rewards.bulkPut(b.rewards.map(stripId));
    if (b.unlocks?.length) await database.unlocks.bulkPut(b.unlocks);
    if (b.insights?.length) await database.insights.bulkPut(b.insights.map(stripId));
    if (b.memories?.length) await database.memories.bulkPut(b.memories.map(stripId));
    if (b.days?.length) await database.days.bulkPut(b.days);
  });
  await ensureSeeded(database);
}

function stripId<T extends { id?: number }>(row: T): T {
  const copy = { ...row };
  delete copy.id;
  return copy;
}

/** Clears activity history but keeps the profile, wallet and unlocked world. */
export async function deleteActivityHistory(database: GlowDB = db): Promise<void> {
  await database.transaction(
    'rw',
    [database.attempts, database.weather, database.insights, database.days],
    async () => {
      await database.attempts.clear();
      await database.weather.clear();
      await database.insights.clear();
      await database.days.clear();
    },
  );
}

/** Resets currency and unlocks. The constellation is preserved — those stars were earned. */
export async function resetRewards(database: GlowDB = db): Promise<void> {
  await database.transaction('rw', [database.wallet, database.rewards, database.unlocks], async () => {
    const current = await database.wallet.get('wallet');
    await database.wallet.put({ ...defaultWallet(), stars: current?.stars ?? 0 });
    await database.rewards.clear();
    await database.unlocks.clear();
  });
}

/** The nuclear option offered in Privacy & Data. */
export async function deleteEverything(database: GlowDB = db): Promise<void> {
  await database.delete();
  await database.open();
  await ensureSeeded(database);
}
