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

export interface DayLog {
  id: string; // YYYY-MM-DD
  openedAt: number;
  interactions: number; // drives the "you've done enough here today" taper
  weatherLogged: boolean;
  celebrationsShown: string[];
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
}
