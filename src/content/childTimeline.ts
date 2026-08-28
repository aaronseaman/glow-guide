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
];

export function windowsForMonths(months: number): ChildWindow[] {
  return CHILD_TIMELINE.filter((w) => months >= w.fromMonths && months <= w.toMonths);
}
