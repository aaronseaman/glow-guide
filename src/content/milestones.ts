/**
 * Milestones belong to the mother, not the baby. Every one of these marks something
 * she did: showing up, asking, learning, being honest.
 */
export interface Milestone {
  id: string;
  title: string;
  body: string;
  /** Evaluated against the running totals in game/progress.ts */
  metric: 'stars' | 'attempts' | 'asks' | 'honest-days' | 'learned' | 'hard-days-shown-up';
  threshold: number;
  reward: { coins: number; gems: number };
  artId: string;
}

export const MILESTONES: Milestone[] = [
  {
    id: 'ms-first-star',
    title: 'The first star',
    body: 'You showed up once. That star stays whatever happens next.',
    metric: 'stars',
    threshold: 1,
    reward: { coins: 20, gems: 1 },
    artId: 'milestone-first-star',
  },
  {
    id: 'ms-ten-stars',
    title: 'A small constellation',
    body: 'Ten check-ins, in whatever order they came. Nothing was lost between them.',
    metric: 'stars',
    threshold: 10,
    reward: { coins: 40, gems: 2 },
    artId: 'milestone-ten-stars',
  },
  {
    id: 'ms-fifty-stars',
    title: 'A sky of your own',
    body: 'Fifty. Not in a row — that was never the point.',
    metric: 'stars',
    threshold: 50,
    reward: { coins: 120, gems: 5 },
    artId: 'milestone-fifty-stars',
  },
  {
    id: 'ms-first-ask',
    title: 'You asked',
    body: 'Asking is the hardest quest in this whole app and you did it.',
    metric: 'asks',
    threshold: 1,
    reward: { coins: 40, gems: 2 },
    artId: 'milestone-first-ask',
  },
  {
    id: 'ms-five-asks',
    title: 'Practised at asking',
    body: 'Five times you told someone what you needed. That is a changed habit.',
    metric: 'asks',
    threshold: 5,
    reward: { coins: 80, gems: 3 },
    artId: 'milestone-five-asks',
  },
  {
    id: 'ms-honest-ten',
    title: 'Ten honest days',
    body: 'You logged the heavy ones as heavy. That honesty is what makes any of this useful.',
    metric: 'honest-days',
    threshold: 10,
    reward: { coins: 60, gems: 2 },
    artId: 'milestone-honest-ten',
  },
  {
    id: 'ms-showed-up-hard',
    title: 'Showed up on the worst days',
    body: 'Five times you opened this on a stormy day. Those are the ones that counted most.',
    metric: 'hard-days-shown-up',
    threshold: 5,
    reward: { coins: 80, gems: 3 },
    artId: 'milestone-showed-up-hard',
  },
  {
    id: 'ms-learned-five',
    title: 'You know what helps',
    body: 'Enough reflections to see a pattern. Your own evidence, not anyone else’s advice.',
    metric: 'learned',
    threshold: 5,
    reward: { coins: 60, gems: 2 },
    artId: 'milestone-learned-five',
  },
  {
    id: 'ms-hundred-attempts',
    title: 'A hundred small things',
    body: 'Completed, skipped, or "nothing in me today" — all hundred were participation.',
    metric: 'attempts',
    threshold: 100,
    reward: { coins: 150, gems: 6 },
    artId: 'milestone-hundred',
  },
];
