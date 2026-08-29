/**
 * Practical activities to do with a child, matched by age in months rather than the
 * mother's postpartum stage (see game/childSuggest.ts). Nothing here is a milestone or
 * an achievement — see CHILD_TIMELINE in content/childTimeline.ts for that boundary.
 * These are simply things to try, sourced from ordinary play, not a curriculum.
 */
export interface ChildActivity {
  id: string;
  title: string;
  fromMonths: number;
  toMonths: number;
  minutes: number;
  materials: string[]; // empty array = nothing needed
  instructions: string;
  developmentAreas: string[];
  variation?: string;
  safetyNote?: string;
}

export const DEVELOPMENT_ACTIVITIES: ChildActivity[] = [
  {
    id: 'child-face-time',
    title: 'Face time',
    fromMonths: 0,
    toMonths: 3,
    minutes: 3,
    materials: [],
    instructions: 'Hold them about a forearm away — that\u2019s where their sight is sharpest — and let them study your face.',
    developmentAreas: ['Attachment', 'Sensory exploration'],
  },
  {
    id: 'child-name-hunt',
    title: 'Name hunt',
    fromMonths: 6,
    toMonths: 24,
    minutes: 5,
    materials: ['a few familiar household objects'],
    instructions: 'Find several familiar objects around the room and name them together, out loud, one at a time.',
    developmentAreas: ['Language', 'Attention'],
  },
  {
    id: 'child-container-transfer',
    title: 'Container transfer',
    fromMonths: 9,
    toMonths: 24,
    minutes: 8,
    materials: ['two containers', 'a few large safe objects'],
    instructions: 'Let them move objects from one container to another, back and forth, for as long as it holds interest.',
    developmentAreas: ['Fine motor', 'Coordination'],
    safetyNote: 'Objects must be too large to be a choking hazard — bigger than a toilet-paper tube.',
  },
  {
    id: 'child-animal-walk',
    title: 'Animal walk',
    fromMonths: 18,
    toMonths: 48,
    minutes: 10,
    materials: [],
    instructions: 'Move around the room like different animals together — waddle, hop, crawl, stomp.',
    developmentAreas: ['Gross motor', 'Imaginative play'],
  },
  {
    id: 'child-face-game',
    title: 'Face game',
    fromMonths: 12,
    toMonths: 48,
    minutes: 5,
    materials: [],
    instructions: 'Make faces together and name the feeling each one shows — happy, surprised, grumpy, sleepy.',
    developmentAreas: ['Emotional recognition', 'Language'],
  },
  {
    id: 'child-what-happens-next',
    title: 'What happens next?',
    fromMonths: 24,
    toMonths: 66,
    minutes: 10,
    materials: [],
    instructions: 'Start a short, simple story out loud and let them decide what happens next.',
    developmentAreas: ['Language', 'Creativity'],
  },
  {
    id: 'child-your-turn-my-turn',
    title: 'Your turn, my turn',
    fromMonths: 18,
    toMonths: 54,
    minutes: 8,
    materials: ['one toy or object to share'],
    instructions: 'Practice handing an object back and forth, naming whose turn it is each time.',
    developmentAreas: ['Social interaction', 'Impulse control'],
  },
  {
    id: 'child-find-three',
    title: 'Find three',
    fromMonths: 24,
    toMonths: 60,
    minutes: 8,
    materials: [],
    instructions: 'Ask them to find three of something — three red things, three round things, three soft things.',
    developmentAreas: ['Early numeracy', 'Classification'],
  },
  {
    id: 'child-little-helper',
    title: 'Little helper',
    fromMonths: 30,
    toMonths: 72,
    minutes: 10,
    materials: [],
    instructions: 'Give them one small, real, age-appropriate household task — wiping a table, carrying a light bag, sorting spoons.',
    developmentAreas: ['Independence', 'Coordination'],
  },
  {
    id: 'child-copy-the-sound',
    title: 'Copy the sound',
    fromMonths: 3,
    toMonths: 12,
    minutes: 4,
    materials: [],
    instructions: 'They make a sound, you copy it back exactly. Let them lead the whole exchange.',
    developmentAreas: ['Language', 'Attachment'],
  },
  {
    id: 'child-texture-walk',
    title: 'Texture walk',
    fromMonths: 6,
    toMonths: 24,
    minutes: 6,
    materials: ['a few different-textured household items'],
    instructions: 'Carry them around and let them touch a few different textures — rug, cushion, cool tile — naming each one.',
    developmentAreas: ['Sensory exploration', 'Language'],
  },
  {
    id: 'child-story-with-pauses',
    title: 'One page, badly read',
    fromMonths: 0,
    toMonths: 36,
    minutes: 5,
    materials: ['any book'],
    instructions: 'Read one page in whatever voice you have left. The words matter less than the sound of you.',
    developmentAreas: ['Early literacy', 'Attachment'],
  },
];

export function activitiesForMonths(months: number): ChildActivity[] {
  return DEVELOPMENT_ACTIVITIES.filter((a) => months >= a.fromMonths && months <= a.toMonths);
}
