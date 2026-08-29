/**
 * A three-set, escalating-intimacy conversation activity for two people, based on the
 * well-known structure of closeness-generating question sets used in relationship
 * research: each set of twelve questions goes a little deeper than the last. The
 * exercise's shape (three sets, twelve questions each, increasing vulnerability) is
 * a well-established idea; the actual question wording below is written fresh rather
 * than quoting any specific published list.
 *
 * Nothing typed here is stored. This is read-aloud content only — the two people
 * answer out loud to each other, and the app's only job is to hold the next prompt
 * and mark a set as finished once both of them have been through all twelve.
 */
export interface ClosenessQuestion {
  id: string;
  text: string;
}

export interface ClosenessSet {
  set: 1 | 2 | 3;
  title: string;
  blurb: string;
  questions: ClosenessQuestion[];
}

export const CLOSENESS_SETS: ClosenessSet[] = [
  {
    set: 1,
    title: 'Set I',
    blurb: 'Warm-up territory. Nothing here should feel like a trap.',
    questions: [
      { id: 'close-1-1', text: 'If you could invite anyone alive to dinner, who would it be?' },
      { id: 'close-1-2', text: 'Is fame something you\u2019d actually want? What kind?' },
      { id: 'close-1-3', text: 'Do you rehearse phone calls in your head before making them? What\u2019s that about?' },
      { id: 'close-1-4', text: 'Describe what a truly perfect day would look like for you.' },
      { id: 'close-1-5', text: 'When did you last catch yourself singing — alone, or in front of someone?' },
      { id: 'close-1-6', text: 'A longer life with an aging mind, or a shorter one with a young body forever — which would you pick?' },
      { id: 'close-1-7', text: 'Do you have a private guess about how your life will end?' },
      { id: 'close-1-8', text: 'Name three things you think the two of you have in common.' },
      { id: 'close-1-9', text: 'What\u2019s something in your life you feel deeply thankful for right now?' },
      { id: 'close-1-10', text: 'Is there anything about how you were raised you\u2019d change if you could?' },
      { id: 'close-1-11', text: 'Take about four minutes and tell your partner your life story, as fully as you can.' },
      { id: 'close-1-12', text: 'If you could wake up tomorrow with one new skill or trait, what would you choose?' },
    ],
  },
  {
    set: 2,
    title: 'Set II',
    blurb: 'A step further in. Slower is fine.',
    questions: [
      { id: 'close-2-1', text: 'If a crystal ball would answer one true thing about your life or future, what would you ask it?' },
      { id: 'close-2-2', text: 'Is there something you\u2019ve wanted to do for a long time but haven\u2019t? What\u2019s stopped you?' },
      { id: 'close-2-3', text: 'What do you consider the biggest achievement of your life so far?' },
      { id: 'close-2-4', text: 'What matters most to you in a friendship?' },
      { id: 'close-2-5', text: 'What\u2019s a memory you treasure more than most?' },
      { id: 'close-2-6', text: 'What\u2019s a memory that still feels painful to sit with?' },
      { id: 'close-2-7', text: 'If you knew you had one year left, would you change how you\u2019re living now? How?' },
      { id: 'close-2-8', text: 'What does friendship actually mean to you?' },
      { id: 'close-2-9', text: 'What place do love and affection hold in your life?' },
      { id: 'close-2-10', text: 'Take turns naming something you admire in your partner — five each.' },
      { id: 'close-2-11', text: 'Was your family close and warm growing up? Happier than most, do you think?' },
      { id: 'close-2-12', text: 'How would you describe your relationship with your mother?' },
    ],
  },
  {
    set: 3,
    title: 'Set III',
    blurb: 'The deep end. Skip anything that doesn\u2019t feel right tonight — there\u2019s no rule saying you have to finish.',
    questions: [
      { id: 'close-3-1', text: 'Each say three true statements that start with "we" — like "we\u2019re both sitting here feeling..."' },
      { id: 'close-3-2', text: 'Finish this out loud: "I wish I had someone I could share ___ with."' },
      { id: 'close-3-3', text: 'If the two of you were about to become close friends, what would matter for them to know about you?' },
      { id: 'close-3-4', text: 'Tell your partner what you like about them — honestly, more than you\u2019d say to someone new.' },
      { id: 'close-3-5', text: 'Share a moment in your life that genuinely embarrassed you.' },
      { id: 'close-3-6', text: 'When did you last cry with someone else there? What about alone?' },
      { id: 'close-3-7', text: 'Tell your partner one more thing you already like about them.' },
      { id: 'close-3-8', text: 'Is there anything you consider off-limits for jokes?' },
      { id: 'close-3-9', text: 'If tonight were your last chance to say something to someone, what would you regret leaving unsaid — and why haven\u2019t you said it yet?' },
      { id: 'close-3-10', text: 'Your home is on fire. Everyone and every pet is safe. You have time to grab one more object — what, and why?' },
      { id: 'close-3-11', text: 'Whose death in your family would hit you hardest? Why?' },
      { id: 'close-3-12', text: 'Share a real problem you\u2019re facing and ask your partner how they\u2019d handle it — then have them reflect back what they hear you feeling about it.' },
    ],
  },
];

export const CLOSENESS_SETS_BY_NUMBER: Record<1 | 2 | 3, ClosenessSet> = {
  1: CLOSENESS_SETS[0],
  2: CLOSENESS_SETS[1],
  3: CLOSENESS_SETS[2],
};

/** Reward scales with how much a set asks of you — deeper sets pay more, matching
 *  the same "harder ask, bigger reward" pattern already used for relationship quests
 *  elsewhere in the app (e.g. content/relationshipQuests.ts). */
export const CLOSENESS_SET_REWARD: Record<1 | 2 | 3, { coins: number; gems: number }> = {
  1: { coins: 20, gems: 0 },
  2: { coins: 32, gems: 1 },
  3: { coins: 48, gems: 2 },
};
