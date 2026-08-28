import type { GuideId } from '../db/types';

export interface Celebration {
  id: string;
  kind: 'mother-birthday' | 'child-birthday' | 'month-mark' | 'season' | 'return';
  title: string;
  /** {name} and {guide} are substituted at render time. */
  body: string;
  artId: string;
  reward: { coins: number; gems: number };
}

export const CELEBRATIONS: Celebration[] = [
  {
    id: 'cel-mother-birthday',
    kind: 'mother-birthday',
    title: 'Happy birthday, {name}',
    body: 'Today is about you, which is a category that has been getting squeezed lately. {guide} has been keeping something for you.',
    artId: 'celebration-mother-birthday',
    reward: { coins: 100, gems: 5 },
  },
  {
    id: 'cel-child-birthday',
    kind: 'child-birthday',
    title: '{name} turns {age} today',
    body: 'A year of them is also a year of you. Both of those happened.',
    artId: 'celebration-child-birthday',
    reward: { coins: 80, gems: 4 },
  },
  {
    id: 'cel-month-mark',
    kind: 'month-mark',
    title: '{name} is {age} months old',
    body: 'The baby grows automatically. Someone should mark what it took from you to get here.',
    artId: 'celebration-month-mark',
    reward: { coins: 30, gems: 1 },
  },
  {
    id: 'cel-return',
    kind: 'return',
    title: 'You came back',
    body: 'Nothing expired while you were away. The garden kept growing without needing you.',
    artId: 'celebration-return',
    reward: { coins: 25, gems: 1 },
  },
  {
    id: 'cel-season-spring',
    kind: 'season',
    title: 'The world changed colour',
    body: 'Spring reached your corner of it. {guide} has redecorated.',
    artId: 'celebration-season-spring',
    reward: { coins: 20, gems: 1 },
  },
];

export function fillTemplate(text: string, vars: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? ''));
}

export const GUIDE_CELEBRATION_LINE: Record<GuideId, string> = {
  maple: 'Something bloomed for this.',
  clover: 'I set this aside for today.',
  juniper: 'You earned this one outright.',
  moss: 'I have been holding onto this.',
  sora: 'The sky did something for you.',
};
