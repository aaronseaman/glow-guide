/**
 * Rough windows for what a baby tends to do, written so that being outside the window
 * is explicitly normal. Nothing here is ever rewarded — the baby's development is not
 * the mother's score.
 */
export interface ChildWindow {
  id: string;
  fromMonths: number;
  toMonths: number;
  title: string;
  note: string;
}

export const CHILD_TIMELINE: ChildWindow[] = [
  { id: 'focus', fromMonths: 0, toMonths: 2, title: 'Focusing on faces', note: 'Best sight is about a forearm away.' },
  { id: 'smile', fromMonths: 1, toMonths: 3, title: 'First real smiles', note: 'Wind-related ones do not count and everyone knows it.' },
  { id: 'coo', fromMonths: 2, toMonths: 5, title: 'Cooing and gurgling', note: 'Copy them back — that is a conversation.' },
  { id: 'roll', fromMonths: 3, toMonths: 7, title: 'Rolling over', note: 'Usually one direction first, for weeks.' },
  { id: 'sit', fromMonths: 5, toMonths: 9, title: 'Sitting unaided', note: 'Wobbling is part of it.' },
  { id: 'solids', fromMonths: 5, toMonths: 8, title: 'Trying food', note: 'Mostly a texture experiment, not nutrition, at first.' },
  { id: 'babble', fromMonths: 6, toMonths: 11, title: 'Babbling with consonants', note: '"Dada" arrives before it means anything.' },
  { id: 'crawl', fromMonths: 6, toMonths: 12, title: 'Moving somehow', note: 'Shuffling, rolling and commando crawling all count.' },
  { id: 'pull-up', fromMonths: 8, toMonths: 13, title: 'Pulling to stand', note: 'Furniture becomes equipment.' },
  { id: 'first-words', fromMonths: 10, toMonths: 16, title: 'First words', note: 'Understanding comes well before speaking.' },
  { id: 'walk', fromMonths: 9, toMonths: 18, title: 'Walking', note: 'The window is enormous and that is fine.' },
  { id: 'run-climb', fromMonths: 16, toMonths: 26, title: 'Running and climbing', note: 'Coordination is still catching up to confidence.' },
  { id: 'two-word', fromMonths: 18, toMonths: 30, title: 'Putting two words together', note: '"More milk" is a whole sentence to them.' },
  { id: 'parallel-play', fromMonths: 24, toMonths: 40, title: 'Playing alongside other children', note: 'Playing near, not yet really with — that comes later.' },
  { id: 'big-feelings', fromMonths: 24, toMonths: 48, title: 'Feelings arriving faster than words', note: 'The tantrum is often frustration at not being understood yet, not defiance.' },
  { id: 'imaginative-play', fromMonths: 30, toMonths: 54, title: 'Pretend play', note: 'A box becomes a boat. Following their lead is the whole activity.' },
  { id: 'full-sentences', fromMonths: 30, toMonths: 48, title: 'Longer sentences', note: 'Grammar wobbles for a while — "I goed there" is progress, not a mistake.' },
  { id: 'sharing-turns', fromMonths: 36, toMonths: 60, title: 'Sharing and turn-taking', note: 'Genuinely hard at this age. Practice matters more than mastery.' },
  { id: 'early-friendships', fromMonths: 42, toMonths: 66, title: 'First real friendships', note: 'Preferring specific playmates, having "best friends" that change weekly.' },
  { id: 'pre-literacy', fromMonths: 42, toMonths: 72, title: 'Noticing letters and rhymes', note: 'Recognising their own name in print is a common early marker.' },
  { id: 'independence-push', fromMonths: 48, toMonths: 72, title: 'Wanting to do it themselves', note: 'Dressing, pouring, deciding — slower, and worth the extra ten minutes when you can spare them.' },
  { id: 'rules-and-fairness', fromMonths: 54, toMonths: 72, title: 'A strong sense of fair and unfair', note: 'Games with rules start to make sense, and so does losing being hard.' },
];

export function windowsForMonths(months: number): ChildWindow[] {
  return CHILD_TIMELINE.filter((w) => months >= w.fromMonths && months <= w.toMonths);
}
