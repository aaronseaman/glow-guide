import type { NeedId, PostpartumStage } from '../db/types';

export type QuestKind = 'core' | 'cbt' | 'baby' | 'relationship' | 'mojo' | 'fun';
export type Energy = 'lowest' | 'low' | 'medium';

export interface Quest {
  id: string;
  title: string;
  /** One or two sentences, second person, no exclamation marks, no cheerleading. */
  description: string;
  /** Honest upper bound in minutes. 0.5 means "half a minute, really". */
  minutes: number;
  needTags: NeedId[];
  stage: PostpartumStage[];
  energy: Energy;
  kind: QuestKind;
  reward: { coins: number; gems?: number };
  /** Asked after completion, in place of the generic reflection, when present. */
  followup?: string;
  /** Suppressed entirely when partner safety risk is flagged. */
  requiresPartner?: boolean;
  /** Only offered when the matching module is switched on in Settings. */
  requiresOptIn?: 'mojo';
  /**
   * Preference-checklist categories this quest touches (see
   * content/intimacyPreferenceItems.ts). A quest is suppressed entirely if the mother
   * has marked any of its categories "no" — a hard boundary, never softened, never
   * asked again. This is separate from `requiresOptIn`, which gates the whole module.
   */
  categoryTags?: string[];
  /**
   * If set, this quest starts locked and is unlocked once with earned currency,
   * exactly like a shop item — never with real money, never time-limited, never
   * suggested as a way to "earn" intimacy. Coins already exist; this just gives them
   * one more place to be spent.
   */
  unlockCost?: { coins?: number; gems?: number };
}

export const CORE_QUESTS: Quest[] = [
  // ---------- BODY ----------
  {
    id: 'body-water-glass',
    title: 'Drink a full glass of water',
    description: 'Fill it, drink it, put the glass down. That is the entire quest.',
    minutes: 0.5,
    needTags: ['body'],
    stage: ['any'],
    energy: 'lowest',
    kind: 'core',
    reward: { coins: 5 },
  },
  {
    id: 'body-eat-something',
    title: 'Eat something that took no effort',
    description: 'Crackers count. Cold toast counts. Standing at the counter counts.',
    minutes: 2,
    needTags: ['body'],
    stage: ['any'],
    energy: 'lowest',
    kind: 'core',
    reward: { coins: 5 },
    followup: 'Had you eaten yet today before this?',
  },
  {
    id: 'body-horizontal',
    title: 'Lie down for five minutes',
    description: 'Not sleep. Just horizontal, with the light off if you can manage it.',
    minutes: 5,
    needTags: ['body', 'me'],
    stage: ['fourth-trimester', 'settling'],
    energy: 'lowest',
    kind: 'core',
    reward: { coins: 8 },
  },
  {
    id: 'body-shoulders',
    title: 'Drop your shoulders',
    description: 'They are up by your ears. Let them down, and unclench your jaw while you are there.',
    minutes: 0.5,
    needTags: ['body'],
    stage: ['any'],
    energy: 'lowest',
    kind: 'core',
    reward: { coins: 4 },
  },
  {
    id: 'body-shower',
    title: 'Get in the shower',
    description: 'No timer, no expectations about washing your hair. Water on skin is the win.',
    minutes: 5,
    needTags: ['body', 'me'],
    stage: ['any'],
    energy: 'low',
    kind: 'core',
    reward: { coins: 12 },
  },
  {
    id: 'body-outside-air',
    title: 'Stand outside for two minutes',
    description: 'Doorstep, balcony, open window. Outside air, on your face, once today.',
    minutes: 2,
    needTags: ['body', 'mind'],
    stage: ['any'],
    energy: 'lowest',
    kind: 'core',
    reward: { coins: 8 },
  },
  {
    id: 'body-pelvic-check',
    title: 'Notice one thing your body is telling you',
    description:
      'Pain, pulling, leaking, numbness, or nothing at all. Naming it is not complaining. It is data for whoever helps you next.',
    minutes: 2,
    needTags: ['body'],
    stage: ['fourth-trimester', 'settling'],
    energy: 'low',
    kind: 'core',
    reward: { coins: 8 },
    followup: 'Is this something you want to raise with a midwife or doctor?',
  },
  {
    id: 'body-stretch-doorframe',
    title: 'Open your chest in a doorway',
    description: 'Hands on the frame, step through until you feel the front of your shoulders open. Ten slow seconds.',
    minutes: 1,
    needTags: ['body'],
    stage: ['any'],
    energy: 'low',
    kind: 'core',
    reward: { coins: 6 },
  },

  // ---------- ME ----------
  {
    id: 'me-three-breaths',
    title: 'Take three soft breaths',
    description: 'Close your eyes if you like. Inhale kindness, exhale what you don’t need.',
    minutes: 0.5,
    needTags: ['me', 'mind'],
    stage: ['any'],
    energy: 'lowest',
    kind: 'core',
    reward: { coins: 5 },
  },
  {
    id: 'me-song',
    title: 'Play one song you loved before',
    description: 'Something from a version of your life that had nothing to do with any of this.',
    minutes: 4,
    needTags: ['me', 'fun'],
    stage: ['any'],
    energy: 'lowest',
    kind: 'core',
    reward: { coins: 8 },
    followup: 'Did that feel like meeting an old friend, or a stranger?',
  },
  {
    id: 'me-name-one-thing',
    title: 'Name one thing that is still yours',
    description: 'A taste, an opinion, a stubbornness. Not a role. Just something that is yours.',
    minutes: 1,
    needTags: ['me'],
    stage: ['any'],
    energy: 'lowest',
    kind: 'core',
    reward: { coins: 6 },
  },
  {
    id: 'me-wear-something',
    title: 'Put on something you chose',
    description: 'Not for anyone. Earrings over pyjamas is a completely legitimate outfit.',
    minutes: 3,
    needTags: ['me', 'body'],
    stage: ['settling', 'finding-footing', 'beyond-year-one'],
    energy: 'low',
    kind: 'core',
    reward: { coins: 10 },
  },
  {
    id: 'me-five-minutes-alone',
    title: 'Take five minutes where nobody needs you',
    description: 'Bathroom floor, parked car, back garden. Location is not the point.',
    minutes: 5,
    needTags: ['me'],
    stage: ['any'],
    energy: 'low',
    kind: 'core',
    reward: { coins: 12 },
  },

  // ---------- MIND ----------
  {
    id: 'mind-brain-dump',
    title: 'Put the loop somewhere else',
    description: 'Write the thought that keeps circling into a note on your phone. It does not need to be tidy.',
    minutes: 3,
    needTags: ['mind'],
    stage: ['any'],
    energy: 'low',
    kind: 'core',
    reward: { coins: 8 },
    followup: 'Is it quieter now that it is outside your head?',
  },
  {
    id: 'mind-name-the-feeling',
    title: 'Give the feeling its actual name',
    description:
      'Not "fine" and not "bad". Try: resentful, frightened, flat, furious, grieving, relieved. Precision helps.',
    minutes: 2,
    needTags: ['mind', 'me'],
    stage: ['any'],
    energy: 'lowest',
    kind: 'core',
    reward: { coins: 8 },
  },
  {
    id: 'mind-five-senses',
    title: 'Find five things in the room',
    description: 'Five you can see, four you can touch, three you can hear. Then stop.',
    minutes: 2,
    needTags: ['mind'],
    stage: ['any'],
    energy: 'lowest',
    kind: 'core',
    reward: { coins: 6 },
  },
  {
    id: 'mind-worry-window',
    title: 'Park one worry until tomorrow',
    description: 'Pick the loudest worry and give it an appointment. It can be dealt with then, not now.',
    minutes: 2,
    needTags: ['mind'],
    stage: ['any'],
    energy: 'low',
    kind: 'core',
    reward: { coins: 8 },
  },

  // ---------- BABY ----------
  {
    id: 'baby-just-watch',
    title: 'Watch them for one minute',
    description: 'No photo, no milestone check, no worrying about what they should be doing yet. Just look.',
    minutes: 1,
    needTags: ['baby'],
    stage: ['any'],
    energy: 'lowest',
    kind: 'core',
    reward: { coins: 6 },
  },
  {
    id: 'baby-skin-contact',
    title: 'Hold them against your chest',
    description: 'Their skin on yours if that is easy today, a cuddle through clothes if it is not.',
    minutes: 5,
    needTags: ['baby', 'body'],
    stage: ['fourth-trimester', 'settling'],
    energy: 'lowest',
    kind: 'core',
    reward: { coins: 10 },
  },
  {
    id: 'baby-narrate',
    title: 'Tell them what you are doing',
    description: '"I am filling the kettle. Now I am finding a cup." Language starts as company, not teaching.',
    minutes: 3,
    needTags: ['baby'],
    stage: ['any'],
    energy: 'low',
    kind: 'core',
    reward: { coins: 8 },
  },
  {
    id: 'baby-hand-over',
    title: 'Hand them to someone else for ten minutes',
    description: 'Partner, friend, safe cot with them awake and settled. Being apart is allowed.',
    minutes: 10,
    needTags: ['baby', 'me'],
    stage: ['any'],
    energy: 'low',
    kind: 'core',
    reward: { coins: 14 },
  },

  // ---------- VILLAGE ----------
  {
    id: 'village-send-message',
    title: 'Send one honest message',
    description: 'To anyone. It can be three words long. "Today is hard" is a complete message.',
    minutes: 2,
    needTags: ['village', 'mind'],
    stage: ['any'],
    energy: 'low',
    kind: 'core',
    reward: { coins: 10 },
    followup: 'Did sending it cost more or less than you expected?',
  },
  {
    id: 'village-accept-help',
    title: 'Say yes to something offered',
    description: 'Someone has offered something recently. Accept it, without balancing the books.',
    minutes: 2,
    needTags: ['village'],
    stage: ['any'],
    energy: 'low',
    kind: 'core',
    reward: { coins: 12, gems: 1 },
  },
  {
    id: 'village-ask-directly',
    title: 'Ask for one specific thing',
    description: 'Specific asks get answered. "Could you bring milk on Thursday" beats "let me know if you can help".',
    minutes: 3,
    needTags: ['village'],
    stage: ['any'],
    energy: 'medium',
    kind: 'core',
    reward: { coins: 14, gems: 1 },
    followup: 'How did asking feel?',
  },
  {
    id: 'village-book-the-appointment',
    title: 'Book the thing you have been putting off',
    description: 'The GP, the health visitor, the dentist, the physio. Booking is the whole quest, not attending.',
    minutes: 5,
    needTags: ['village', 'body'],
    stage: ['any'],
    energy: 'medium',
    kind: 'core',
    reward: { coins: 18, gems: 1 },
  },
  {
    id: 'village-leave-house',
    title: 'Go somewhere with other adults in it',
    description: 'A shop counts. You do not have to talk to any of them.',
    minutes: 20,
    needTags: ['village', 'me'],
    stage: ['settling', 'finding-footing', 'beyond-year-one'],
    energy: 'medium',
    kind: 'core',
    reward: { coins: 20, gems: 1 },
  },

  // ---------- FUN ----------
  {
    id: 'fun-something-stupid',
    title: 'Watch something deliberately stupid',
    description: 'Low stakes, no plot, nothing improving. Three minutes of it.',
    minutes: 3,
    needTags: ['fun', 'me'],
    stage: ['any'],
    energy: 'lowest',
    kind: 'fun',
    reward: { coins: 6 },
  },
  {
    id: 'fun-eat-the-good-one',
    title: 'Eat the nice thing you were saving',
    description: 'You were saving it for an occasion. This is the occasion.',
    minutes: 2,
    needTags: ['fun', 'body'],
    stage: ['any'],
    energy: 'lowest',
    kind: 'fun',
    reward: { coins: 6 },
  },
  {
    id: 'fun-dance-badly',
    title: 'Dance badly to one song',
    description: 'With the baby or without. Badly is a requirement, not a risk.',
    minutes: 4,
    needTags: ['fun', 'body'],
    stage: ['any'],
    energy: 'low',
    kind: 'fun',
    reward: { coins: 10 },
  },
];
