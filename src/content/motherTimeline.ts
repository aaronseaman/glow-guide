import type { PostpartumStage } from '../db/types';

/**
 * The mother's own timeline. Deliberately built from the birth of her youngest child,
 * and deliberately vaguer than the baby's — recovery is not a schedule.
 */
export interface MotherPhase {
  stage: PostpartumStage;
  fromWeeks: number;
  toWeeks: number;
  label: string;
  note: string;
}

export const MOTHER_TIMELINE: MotherPhase[] = [
  {
    stage: 'fourth-trimester',
    fromWeeks: 0,
    toWeeks: 12,
    label: 'The fourth trimester',
    note: 'Survival is the whole job. Nothing here should ask more than a few minutes of you.',
  },
  {
    stage: 'settling',
    fromWeeks: 12,
    toWeeks: 32,
    label: 'Settling',
    note: 'Some rhythm arrives, unevenly. This is often when the feelings you postponed show up.',
  },
  {
    stage: 'finding-footing',
    fromWeeks: 32,
    toWeeks: 64,
    label: 'Finding your footing',
    note: 'Room appears for things that are only yours. Taking it is a skill, not a luxury.',
  },
  {
    stage: 'beyond-year-one',
    fromWeeks: 64,
    toWeeks: Number.POSITIVE_INFINITY,
    label: 'Beyond the first year',
    note: 'Postpartum does not end at twelve months. Neither does this.',
  },
];

export function stageForWeeks(weeks: number): PostpartumStage {
  const phase = MOTHER_TIMELINE.find((p) => weeks >= p.fromWeeks && weeks < p.toWeeks);
  return phase?.stage ?? 'any';
}

export function phaseForStage(stage: PostpartumStage): MotherPhase | undefined {
  return MOTHER_TIMELINE.find((p) => p.stage === stage);
}
