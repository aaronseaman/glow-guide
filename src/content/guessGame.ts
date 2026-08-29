/**
 * "Do You Know Me?" — a turn-based guessing game for two people sharing one device.
 * One person is the subject, the other guesses; the subject self-grades the guess
 * (no string-matching against free text — that's fragile and this app already leans
 * on people's own honest judgment everywhere else, e.g. reflections after a quest).
 * Nothing here is stored: the round lives in component state only and disappears
 * when it ends. Only the fact that a round happened is logged, the same lightweight
 * way every other tool in the app tracks use — see LocalEventType.
 */
export interface GuessPrompt {
  id: string;
  category: 'favorites' | 'past' | 'quirks' | 'dreams' | 'love' | 'hypotheticals';
  /** {name} is substituted with the current subject's name at render time. */
  question: string;
}

export const GUESS_PROMPTS: GuessPrompt[] = [
  // ---------- favorites ----------
  { id: 'guess-color', category: 'favorites', question: "What is {name}'s favorite color?" },
  { id: 'guess-food', category: 'favorites', question: "What is {name}'s favorite food?" },
  { id: 'guess-movie', category: 'favorites', question: "What is {name}'s favorite movie?" },
  { id: 'guess-season', category: 'favorites', question: "What is {name}'s favorite season?" },
  { id: 'guess-snack', category: 'favorites', question: "What snack does {name} always go for?" },
  { id: 'guess-drink', category: 'favorites', question: "What's {name}'s go-to drink order?" },
  { id: 'guess-song', category: 'favorites', question: "What song can {name} not skip if it comes on?" },
  { id: 'guess-smell', category: 'favorites', question: "What's a smell {name} genuinely loves?" },
  { id: 'guess-weather', category: 'favorites', question: "What's {name}'s favorite kind of weather?" },
  { id: 'guess-holiday', category: 'favorites', question: "What's {name}'s favorite holiday?" },
  { id: 'guess-restaurant', category: 'favorites', question: "If {name} could pick any restaurant tonight, where would it be?" },

  // ---------- past ----------
  { id: 'guess-oldest-sibling', category: 'past', question: "What is {name}'s oldest sibling's name? (Or: were they the oldest?)" },
  { id: 'guess-first-pet', category: 'past', question: "What was the name of {name}'s first pet?" },
  { id: 'guess-hometown', category: 'past', question: "What town did {name} grow up in?" },
  { id: 'guess-first-job', category: 'past', question: "What was {name}'s first job?" },
  { id: 'guess-childhood-nickname', category: 'past', question: 'Did {name} have a childhood nickname — what was it?' },
  { id: 'guess-school-subject', category: 'past', question: "What was {name}'s favorite subject in school?" },
  { id: 'guess-first-car', category: 'past', question: "What was {name}'s first car?" },
  { id: 'guess-childhood-dream-job', category: 'past', question: 'What did {name} want to be when they grew up?' },
  { id: 'guess-best-friend-childhood', category: 'past', question: "Who was {name}'s best friend growing up?" },
  { id: 'guess-first-concert', category: 'past', question: "What was {name}'s first concert, or the first artist they loved?" },

  // ---------- quirks ----------
  { id: 'guess-fear', category: 'quirks', question: "What is {name} genuinely a little afraid of?" },
  { id: 'guess-guilty-pleasure', category: 'quirks', question: "What's {name}'s guilty-pleasure show?" },
  { id: 'guess-pet-peeve', category: 'quirks', question: "What's one of {name}'s pet peeves?" },
  { id: 'guess-comfort-thing', category: 'quirks', question: 'What does {name} do to unwind after a hard day?' },
  { id: 'guess-morning-or-night', category: 'quirks', question: 'Is {name} more of a morning person or a night person?' },
  { id: 'guess-weird-habit', category: 'quirks', question: "What's a small, slightly weird habit {name} has?" },
  { id: 'guess-laugh-trigger', category: 'quirks', question: 'What reliably makes {name} laugh?' },
  { id: 'guess-superstition', category: 'quirks', question: 'Does {name} have any superstitions — what is one?' },

  // ---------- dreams ----------
  { id: 'guess-vacation', category: 'dreams', question: "Where's {name}'s dream vacation?" },
  { id: 'guess-bucket-list', category: 'dreams', question: "What's on {name}'s bucket list, if you had to guess one thing?" },
  { id: 'guess-hidden-talent', category: 'dreams', question: 'What skill does {name} wish they had?' },
  { id: 'guess-if-not-this', category: 'dreams', question: 'If {name} could do any other job for a year, what would it be?' },
  { id: 'guess-dream-house', category: 'dreams', question: "What's {name}'s idea of a dream house?" },
  { id: 'guess-superpower', category: 'dreams', question: 'If {name} could have one superpower, what would they pick?' },

  // ---------- love ----------
  { id: 'guess-love-language', category: 'love', question: 'How does {name} most like to be shown affection?' },
  { id: 'guess-first-impression', category: 'love', question: "What was {name}'s first impression of you, if you had to guess?" },
  { id: 'guess-proud-moment', category: 'love', question: 'What moment in your relationship is {name} proudest of?' },
  { id: 'guess-appreciates-most', category: 'love', question: 'What do you think {name} appreciates most about you?' },
  { id: 'guess-favorite-memory', category: 'love', question: "What's {name}'s favorite memory of the two of you?" },

  // ---------- hypotheticals ----------
  { id: 'guess-lottery', category: 'hypotheticals', question: 'If {name} won the lottery tomorrow, what would they do first?' },
  { id: 'guess-last-meal', category: 'hypotheticals', question: "What would {name} pick for a last meal, no restrictions?" },
  { id: 'guess-desert-island', category: 'hypotheticals', question: 'One object {name} would bring to a desert island?' },
  { id: 'guess-dinner-guest', category: 'hypotheticals', question: "If {name} could have dinner with anyone, living or not, who?" },
];

export function fillPrompt(question: string, name: string): string {
  return question.replace(/\{name\}/g, name);
}

/** Picks `count` distinct prompts at random, deterministic if a seeded rnd is passed. */
export function drawPrompts(count: number, rnd: () => number = Math.random): GuessPrompt[] {
  const pool = [...GUESS_PROMPTS];
  const picked: GuessPrompt[] = [];
  const n = Math.min(count, pool.length);
  for (let i = 0; i < n; i++) {
    const idx = Math.floor(rnd() * pool.length);
    picked.push(pool.splice(idx, 1)[0]);
  }
  return picked;
}
