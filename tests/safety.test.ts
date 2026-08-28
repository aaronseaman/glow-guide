import { describe, expect, it } from 'vitest';
import {
  DE_ESCALATION_DAYS,
  isCrisisLevel,
  rank,
  shouldOfferScreening,
  showsGameUI,
  transition,
} from '../src/safety/machine';
import { crisisResources, scanText, scorePHQ2, scorePHQ9 } from '../src/content/safetyRules';
import type { SafetyState } from '../src/db/types';

const state = (over: Partial<SafetyState> = {}): SafetyState => ({
  id: 'safety',
  level: 'normal',
  since: Date.now(),
  reason: 'test',
  partnerRisk: false,
  lastScreeningPromptAt: null,
  acknowledgedResourcesAt: null,
  ...over,
});

describe('escalation', () => {
  it('escalates immediately on a screening result', () => {
    const r = transition(state(), { type: 'screening-result', level: 'elevated-concern', reason: 'score' });
    expect(r.state.level).toBe('elevated-concern');
    expect(r.changed).toBe(true);
  });

  it('escalates on a text signal and presents resources in crisis', () => {
    const r = transition(state(), { type: 'text-signal', level: 'urgent', reason: 'x' });
    expect(r.state.level).toBe('urgent');
    expect(r.presentResources).toBe(true);
  });

  it('does not step backwards when a lower signal arrives', () => {
    const r = transition(state({ level: 'urgent' }), { type: 'text-signal', level: 'watch', reason: 'x' });
    expect(r.state.level).toBe('urgent');
  });

  it('treats a run of heavy days as a nudge, never a diagnosis', () => {
    expect(transition(state(), { type: 'weather-run', heavyDays: 4 }).state.level).toBe('normal');
    expect(transition(state(), { type: 'weather-run', heavyDays: 5 }).state.level).toBe('watch');
    expect(transition(state(), { type: 'weather-run', heavyDays: 10 }).state.level).toBe('check-in-recommended');
  });
});

describe('de-escalation is slow', () => {
  it('steps down only one level on a better screening', () => {
    const r = transition(state({ level: 'elevated-concern' }), {
      type: 'screening-result',
      level: 'normal',
      reason: 'better',
    });
    expect(r.state.level).toBe('check-in-recommended');
  });

  it('will not leave crisis mode on self-report alone', () => {
    for (const level of ['human-support', 'urgent'] as const) {
      const r = transition(state({ level }), { type: 'user-says-im-ok' });
      expect(r.state.level).toBe(level);
    }
  });

  it('lets the user explicitly exit crisis mode, one level at a time', () => {
    // A person must always be able to leave a screen. From 'urgent' this takes two
    // deliberate exits — the first only reaches 'human-support', which is still crisis.
    const fromUrgent = transition(state({ level: 'urgent' }), { type: 'user-exits-crisis' });
    expect(fromUrgent.state.level).toBe('human-support');
    expect(isCrisisLevel(fromUrgent.state.level)).toBe(true);

    const fromHumanSupport = transition(fromUrgent.state, { type: 'user-exits-crisis' });
    expect(fromHumanSupport.state.level).toBe('elevated-concern');
    expect(isCrisisLevel(fromHumanSupport.state.level)).toBe(false);
  });

  it('does nothing outside crisis mode', () => {
    const r = transition(state({ level: 'watch' }), { type: 'user-exits-crisis' });
    expect(r.state.level).toBe('watch');
    expect(r.changed).toBe(false);
  });

  it('requires the full quiet period before stepping down', () => {
    const s = state({ level: 'watch' });
    expect(transition(s, { type: 'quiet-period', days: DE_ESCALATION_DAYS.watch - 1 }).state.level).toBe('watch');
    expect(transition(s, { type: 'quiet-period', days: DE_ESCALATION_DAYS.watch }).state.level).toBe('normal');
  });

  it('holds crisis level while partner risk is unresolved', () => {
    const s = state({ level: 'human-support', partnerRisk: true });
    expect(transition(s, { type: 'quiet-period', days: 999 }).state.level).toBe('human-support');
  });
});

describe('partner safety', () => {
  it('escalates and flags risk when fear is reported', () => {
    const r = transition(state(), { type: 'partner-risk-reported' });
    expect(r.state.partnerRisk).toBe(true);
    expect(isCrisisLevel(r.state.level)).toBe(true);
    expect(r.presentResources).toBe(true);
  });

  it('detects fear in free text', () => {
    expect(scanText('I am afraid of him')?.level).toBe('human-support');
    expect(scanText('he hit me last night')?.level).toBe('human-support');
  });
});

describe('game UI suppression', () => {
  it('hides all game presentation at the top two levels', () => {
    expect(showsGameUI('elevated-concern')).toBe(true);
    expect(showsGameUI('human-support')).toBe(false);
    expect(showsGameUI('urgent')).toBe(false);
  });

  it('orders levels consistently', () => {
    expect(rank('normal')).toBeLessThan(rank('watch'));
    expect(rank('human-support')).toBeLessThan(rank('urgent'));
  });
});

describe('screening scoring', () => {
  it('gates the long instrument on the two-item score', () => {
    expect(scorePHQ2([1, 1]).positive).toBe(false);
    expect(scorePHQ2([2, 1]).positive).toBe(true);
  });

  it('routes item 9 independently of the total', () => {
    const low = scorePHQ9([0, 0, 0, 0, 0, 0, 0, 0, 1]);
    expect(low.score).toBe(1);
    expect(low.level).toBe('human-support');

    const top = scorePHQ9([0, 0, 0, 0, 0, 0, 0, 0, 3]);
    expect(top.level).toBe('urgent');
  });

  it('follows the standard severity bands otherwise', () => {
    expect(scorePHQ9([0, 0, 0, 0, 0, 0, 0, 0, 0]).level).toBe('normal');
    expect(scorePHQ9([1, 1, 1, 1, 1, 0, 0, 0, 0]).level).toBe('watch');
    expect(scorePHQ9([2, 2, 2, 2, 2, 0, 0, 0, 0]).level).toBe('check-in-recommended');
    expect(scorePHQ9([2, 2, 2, 2, 2, 2, 2, 1, 0]).level).toBe('elevated-concern');
    expect(scorePHQ9([3, 3, 3, 3, 3, 3, 2, 0, 0]).level).toBe('human-support');
  });
});

describe('crisis resources', () => {
  it('always returns something actionable, including for unknown regions', () => {
    for (const region of ['us', 'uk', 'ca', 'au', 'nz', 'ie', 'other'] as const) {
      expect(crisisResources(region).length).toBeGreaterThan(0);
    }
  });
});

describe('screening cadence', () => {
  it('never asks more often than every fortnight', () => {
    const recent = state({ level: 'watch', lastScreeningPromptAt: Date.now() - 3 * 86_400_000 });
    expect(shouldOfferScreening(recent)).toBe(false);
    const old = state({ level: 'watch', lastScreeningPromptAt: Date.now() - 20 * 86_400_000 });
    expect(shouldOfferScreening(old)).toBe(true);
  });
});
