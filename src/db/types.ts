/* Every record shape stored on the device. Nothing here ever leaves the phone. */

export type GuideId = 'maple' | 'clover' | 'juniper' | 'moss' | 'sora';

export type NeedId = 'me' | 'body' | 'mind' | 'baby' | 'us' | 'village' | 'fun';

/** Weeks since birth are bucketed into stages so content can be timed without being prescriptive. */
export type PostpartumStage =
  | 'fourth-trimester'
  | 'settling'
  | 'finding-footing'
  | 'beyond-year-one'
  | 'any';

export type WeatherId = 'bright' | 'soft' | 'heavy' | 'stormy' | 'numb';

export type SafetyLevel =
  | 'normal'
  | 'watch'
  | 'check-in-recommended'
  | 'elevated-concern'
  | 'human-support'
  | 'urgent';

export interface Child {
  id: string;
  name: string;
  birthday: string; // ISO local calendar day: YYYY-MM-DD
}

export interface Partner {
  name: string;
  label: string; // "husband", "wife", "partner", "co-parent" — free text
}

export interface Profile {
  id: 'me';
  name: string;
  birthday?: string;
  children: Child[];
  partner?: Partner;
  guideId: GuideId;
  profileCompleted: boolean;
  theme: 'dawn' | 'blossom' | 'meadow' | 'tide';
  createdAt: number;
}

export interface CrisisContact {
  id: string;
  name: string;
  phone: string;
}

export interface Settings {
  id: 'settings';
  mojoEnabled: boolean; // opt-in; off until switched on in Settings
  partnerContentEnabled: boolean; // switched off automatically if fear is reported
  reminderTime: string | null; // "HH:MM" local, or null
  gentleNudges: boolean;
  reducedMotion: boolean;
  largeText: boolean;
  crisisContacts: CrisisContact[]; // the mother's own trusted people
  region: 'us' | 'uk' | 'ca' | 'au' | 'nz' | 'ie' | 'other';
  lastSeenVersion: string;
  /** A lightweight privacy screen, not real security — a shared-phone deterrent, not
   *  encryption. Hash only, never the PIN itself. See safety/pin.ts. */
  pinEnabled: boolean;
  pinHash: string | null;
}

/** The informal daily read. Never a clinical measure. */
export interface WeatherEntry {
  id?: number;
  day: string; // YYYY-MM-DD
  at: number;
  weather: WeatherId;
  underneath: string[]; // "tired", "baby", "overwhelm", "partner", ...
  note?: string;
}

/** The validated instrument. Its own table so it is never mixed with mood. */
export interface ScreeningEntry {
  id?: number;
  at: number;
  instrument: 'phq2' | 'phq9' | 'epds';
  answers: number[];
  score: number;
  /** PHQ-9 item 9 / EPDS item 10 — recorded separately because it routes on its own. */
  selfHarmItem: number | null;
  resultLevel: SafetyLevel;
}

export type AttemptOutcome = 'completed' | 'skipped' | 'not-today' | 'nothing-in-me';
export type Helpfulness = 'yes' | 'a-little' | 'not-really' | 'worse' | 'unanswered';

export interface Attempt {
  id?: number;
  at: number;
  day: string;
  questId: string;
  needId: NeedId;
  outcome: AttemptOutcome;
  helpfulness: Helpfulness;
  minutesOffered: number | null; // from the "Give me a win" ladder
}

export interface Wallet {
  id: 'wallet';
  coins: number;
  gems: number;
  stars: number; // constellation: one permanent star per check-in, never removed
  lifetimeCoins: number;
  lifetimeGems: number;
}

export interface RewardEvent {
  id?: number;
  at: number;
  day: string;
  reason: string;
  coins: number;
  gems: number;
  stars: number;
}

export interface Unlock {
  id: string; // item id from the catalogue
  at: number;
  source: 'shop' | 'chest' | 'milestone' | 'gift';
}

export interface SafetyState {
  id: 'safety';
  level: SafetyLevel;
  since: number;
  reason: string;
  /** Set when the mother indicates fear or coercion at home. Suppresses partner content. */
  partnerRisk: boolean;
  lastScreeningPromptAt: number | null;
  acknowledgedResourcesAt: number | null;
}

export interface InsightRecord {
  id?: number;
  at: number;
  ruleId: string;
  text: string;
  dismissed: boolean;
}

export interface MemoryEntry {
  id?: number;
  at: number;
  day: string;
  kind: 'milestone' | 'first' | 'note' | 'celebration';
  title: string;
  body?: string;
  artId?: string;
}

export interface MojoState {
  id: 'mojo';
  stageIndex: number; // index into the mojo ladder
  pausedUntil: number | null;
  painReported: boolean;
}

export type PreferenceValue = 'yes' | 'curious' | 'maybe' | 'no' | 'skip';

/** One answer to one item on the Sexy Time preference checklist. Keyed by item id, so
 *  re-answering an item overwrites rather than duplicates — there is only ever one
 *  current answer per item, never a history of changing minds to sift through. */
export interface IntimacyPreference {
  id: string; // matches PreferenceItem.id
  value: PreferenceValue;
  at: number;
}

/**
 * A minimal local engagement event. Deliberately not a general analytics table: it
 * exists only so Trends can say things like "you opened Conflict Reset four times this
 * month" without adding a new metric table for every tool that gets built. Metadata is
 * kept to almost nothing on purpose — see PRIVACY_MODEL.md.
 */
export type LocalEventType =
  | 'communication-help-me-say-this'
  | 'communication-conflict-reset'
  | 'communication-repair-attempt-used'
  | 'sexy-time-opened'
  | 'connection-guess-game'
  | 'sexy-would-you-rather'
  | 'sexy-desire-cards'
  | 'sexy-challenges'
  | 'closeness-set-1'
  | 'closeness-set-2'
  | 'closeness-set-3'
  | 'trends-viewed';

export interface LocalEvent {
  id?: number;
  type: LocalEventType;
  at: number;
  day: string;
}

/** One completed child-development activity. Belongs to the child, not to a metric —
 *  there is no score, streak, or "on track" flag anywhere near this table. */
export interface CompletedActivity {
  id?: number;
  activityId: string;
  childId: string;
  at: number;
  day: string;
}

export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';
export type FamilySlot = 'mother' | 'partner' | 'shared' | 'family';

/**
 * A card's *definition* lives in content/cardPool.ts (name, artwork, rarity, which
 * family member it represents) — this table only stores what's earned: whether it's
 * been pulled at all, how many times, and when. Splitting it this way means the
 * definition can be edited freely without ever touching saved progress.
 */
export interface CollectibleCardState {
  id: string; // matches CardDefinition.id
  isUnlocked: boolean;
  dateUnlocked: number | null;
  copiesOwned: number; // duplicates beyond the first convert to bonus currency
}

/**
 * One pull, kept only long enough to drive the pity counter (see game/gacha.ts) and
 * to let "new vs duplicate" be computed without re-deriving it from card state at
 * query time. Not a spending log — no purpose beyond those two things.
 */
export interface PullRecord {
  id?: number;
  at: number;
  day: string;
  cardId: string;
  rarity: Rarity;
  wasDuplicate: boolean;
}

export interface DayLog {
  id: string; // YYYY-MM-DD
  openedAt: number;
  interactions: number; // drives the "you've done enough here today" taper
  weatherLogged: boolean;
  celebrationsShown: string[];
}

/**
 * "Have you noticed...?" is answered the same as the weather check-in: an honest,
 * unscored self-report about the reader's own behaviour, never a diagnosis of a
 * partner. A day with no check-in implies nothing — this is never used to accuse
 * absence of dishonesty, and the reward for answering is identical whatever is
 * answered, exactly like WeatherEntry, so there is no incentive built into the app
 * to answer anything but honestly.
 */
export type WatchForValue = 'no' | 'a-little' | 'yes';

export interface WatchForCheckIn {
  id?: number;
  at: number;
  day: string;
  patternId: string; // matches WatchForItem.id
  value: WatchForValue;
}

/** Rotation memory for the passive "what you may notice" note on the Growing card —
 *  exists only so the same note doesn't repeat every time the card is shown. */
export interface ShownDevelopmentTip {
  id?: number;
  tipId: string;
  shownAt: number;
}

export interface ExportBundle {
  format: 'glow-guide-export';
  schemaVersion: number;
  exportedAt: string;
  profile: Profile | null;
  settings: Settings | null;
  wallet: Wallet | null;
  safety: SafetyState | null;
  mojo: MojoState | null;
  weather: WeatherEntry[];
  screenings: ScreeningEntry[];
  attempts: Attempt[];
  rewards: RewardEvent[];
  unlocks: Unlock[];
  insights: InsightRecord[];
  memories: MemoryEntry[];
  days: DayLog[];
  intimacyPreferences: IntimacyPreference[];
  localEvents: LocalEvent[];
  completedActivities: CompletedActivity[];
  watchForCheckIns: WatchForCheckIn[];
  shownDevelopmentTips: ShownDevelopmentTip[];
  cardStates: CollectibleCardState[];
  pulls: PullRecord[];
}
