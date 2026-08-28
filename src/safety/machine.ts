import type { SafetyLevel, SafetyState } from '../db/types';

/**
 * The safety state machine.
 *
 * Levels, in order of seriousness:
 *   normal → watch → check-in-recommended → elevated-concern → human-support → urgent
 *
 * Two rules govern every transition:
 *   1. Escalation is immediate. Any signal that warrants a higher level applies at once.
 *   2. De-escalation is slow and never automatic from a single good day. It requires
 *      either a fresh screening that scores lower, or a quiet period, and it can only
 *      step down one level at a time.
 *
 * The top two levels are "crisis mode": the game presentation is removed entirely.
 */

export const LEVEL_ORDER: SafetyLevel[] = [
  'normal',
  'watch',
  'check-in-recommended',
  'elevated-concern',
  'human-support',
  'urgent',
];

export function rank(level: SafetyLevel): number {
  return LEVEL_ORDER.indexOf(level);
}

export function isCrisisLevel(level: SafetyLevel): boolean {
  return level === 'human-support' || level === 'urgent';
}

/** Below this level the app looks and behaves normally. */
export function showsGameUI(level: SafetyLevel): boolean {
  return !isCrisisLevel(level);
}

export type SafetyEvent =
  | { type: 'screening-result'; level: SafetyLevel; reason: string }
  | { type: 'text-signal'; level: SafetyLevel; reason: string }
  | { type: 'weather-run'; heavyDays: number }
  | { type: 'partner-risk-reported' }
  | { type: 'partner-risk-cleared' }
  | { type: 'user-says-im-ok' }
  | { type: 'user-exits-crisis' }
  | { type: 'quiet-period'; days: number }
  | { type: 'resources-acknowledged'; at: number };

/** Days at a level before a quiet period may step it down one notch. */
export const DE_ESCALATION_DAYS: Record<SafetyLevel, number> = {
  normal: 0,
  watch: 14,
  'check-in-recommended': 21,
  'elevated-concern': 28,
  'human-support': 45,
  urgent: 60,
};

export interface TransitionResult {
  state: SafetyState;
  changed: boolean;
  /** Set when the UI should immediately present crisis resources. */
  presentResources: boolean;
}

export function transition(state: SafetyState, event: SafetyEvent, now = Date.now()): TransitionResult {
  const stay = (): TransitionResult => ({ state, changed: false, presentResources: false });

  const escalateTo = (level: SafetyLevel, reason: string): TransitionResult => {
    if (rank(level) <= rank(state.level)) {
      // Already at or above this level: refresh the reason but do not restart the clock.
      return { state: { ...state, reason }, changed: false, presentResources: isCrisisLevel(state.level) };
    }
    return {
      state: { ...state, level, since: now, reason },
      changed: true,
      presentResources: isCrisisLevel(level),
    };
  };

  switch (event.type) {
    case 'screening-result': {
      // A screening is authoritative in both directions, but downward only by one step.
      if (rank(event.level) > rank(state.level)) return escalateTo(event.level, event.reason);
      if (rank(event.level) < rank(state.level)) {
        const next = LEVEL_ORDER[Math.max(0, rank(state.level) - 1)];
        return {
          state: { ...state, level: next, since: now, reason: 'a lower screening score' },
          changed: true,
          presentResources: false,
        };
      }
      return stay();
    }

    case 'text-signal':
      return escalateTo(event.level, event.reason);

    case 'weather-run': {
      // A run of hard days is a nudge toward screening, never a diagnosis.
      if (event.heavyDays >= 10) return escalateTo('check-in-recommended', 'a long run of heavy days');
      if (event.heavyDays >= 5) return escalateTo('watch', 'several heavy days in a row');
      return stay();
    }

    case 'partner-risk-reported':
      return {
        state: {
          ...state,
          partnerRisk: true,
          level: rank(state.level) < rank('human-support') ? 'human-support' : state.level,
          since: rank(state.level) < rank('human-support') ? now : state.since,
          reason: 'safety at home',
        },
        changed: true,
        presentResources: true,
      };

    case 'partner-risk-cleared':
      return { state: { ...state, partnerRisk: false }, changed: state.partnerRisk, presentResources: false };

    case 'resources-acknowledged':
      return {
        state: { ...state, acknowledgedResourcesAt: event.at },
        changed: true,
        presentResources: false,
      };

    case 'user-says-im-ok': {
      // Self-report can soften a soft level. It can never leave crisis mode on its own,
      // because that is exactly the moment where an app should not take her word for it.
      if (isCrisisLevel(state.level)) return stay();
      if (state.level === 'normal') return stay();
      const next = LEVEL_ORDER[rank(state.level) - 1];
      return { state: { ...state, level: next, since: now, reason: 'you told me you’re okay' }, changed: true, presentResources: false };
    }

    case 'user-exits-crisis': {
      // A person must always be able to leave a screen — holding someone on it against
      // their will is its own harm, and no app should be able to lock a person in.
      // This is deliberately distinct from 'user-says-im-ok': it steps down only one
      // level at a time (so urgent -> human-support still shows the crisis screen,
      // requiring a second deliberate exit before game UI returns), it is logged as a
      // self-exit rather than a resolution, and support access remains reachable
      // elsewhere in the app regardless of level (see SettingsScreen / SupportSheet).
      if (!isCrisisLevel(state.level)) return stay();
      const next = LEVEL_ORDER[rank(state.level) - 1];
      return {
        state: { ...state, level: next, since: now, reason: 'left the crisis screen' },
        changed: true,
        presentResources: false,
      };
    }

    case 'quiet-period': {
      if (state.level === 'normal') return stay();
      if (state.partnerRisk && isCrisisLevel(state.level)) return stay();
      const required = DE_ESCALATION_DAYS[state.level];
      if (event.days < required) return stay();
      const next = LEVEL_ORDER[rank(state.level) - 1];
      return { state: { ...state, level: next, since: now, reason: 'a settled stretch' }, changed: true, presentResources: false };
    }
  }
}

/** How long since the level last changed, in whole days. */
export function daysAtLevel(state: SafetyState, now = Date.now()): number {
  return Math.floor((now - state.since) / 86_400_000);
}

/** Whether to offer a screening now. Never more often than every two weeks. */
export function shouldOfferScreening(state: SafetyState, now = Date.now()): boolean {
  const FORTNIGHT = 14 * 86_400_000;
  if (state.lastScreeningPromptAt === null) return true;
  if (now - state.lastScreeningPromptAt < FORTNIGHT) return false;
  return rank(state.level) >= rank('watch');
}

export const LEVEL_COPY: Record<SafetyLevel, { title: string; body: string }> = {
  normal: { title: '', body: '' },
  watch: {
    title: 'I’m keeping an eye on the last couple of weeks',
    body: 'Nothing to do about it. I’ll ask you a couple of set questions sometime soon.',
  },
  'check-in-recommended': {
    title: 'Worth mentioning to someone',
    body: 'Next time you see a GP, midwife or health visitor, this is worth raising. Bringing it up is the whole step.',
  },
  'elevated-concern': {
    title: 'I’d like you to talk to someone this week',
    body: 'Not because something is wrong with you. Because this is what the support exists for, and it works better early.',
  },
  'human-support': {
    title: 'This needs a person, not an app',
    body: 'I’m going to stop suggesting quests and put the numbers in front of you instead.',
  },
  urgent: {
    title: 'Please talk to someone right now',
    body: 'You do not have to explain it well. You just have to make the call.',
  },
};
