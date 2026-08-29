/**
 * "Watch For" — a condensed version of the Gottman Four Horsemen, renamed and cut down
 * to fit a small carousel card rather than a full educational page. Full framework
 * available on request elsewhere; this is the pocket version.
 *
 * Kept strictly self-facing: every question is "am I doing this", never "is my partner
 * doing this". This is not a tool for diagnosing anyone else.
 *
 * `noticedPrompt` is the actual check-in question, phrased so a "no" answer is a
 * genuinely fine, complete, unremarkable answer — nothing about asking implies the
 * pattern is present. Only a "yes" or "a little" surfaces the tip; a clean sweep of
 * "no" answers gets one warm line and nothing else.
 */
export interface WatchForItem {
  id: string;
  /** Original Gottman term, kept only as a quiet subtitle — the label itself is renamed. */
  formalName: string;
  label: string;
  /** The actual check-in question, answered no / a little / yes. */
  noticedPrompt: string;
  soundsLike: string;
  selfCheck: string;
  tryInstead: string;
  example: string;
}

export const WATCH_FOR_ITEMS: WatchForItem[] = [
  {
    id: 'wf-criticism',
    formalName: 'Criticism',
    label: 'Attacking, not describing',
    noticedPrompt: 'Lately, have you noticed yourself aiming at who they are rather than what happened?',
    soundsLike: '"You never..." / "You always..."',
    selfCheck: 'Am I naming a behaviour, or their character?',
    tryInstead: 'Name the moment, then the ask.',
    example: '"I\u2019m overwhelmed \u2014 could you take the dishes tonight?"',
  },
  {
    id: 'wf-contempt',
    formalName: 'Contempt',
    label: 'Looking down, not across',
    noticedPrompt: 'Has mockery, eye-rolling, or sarcasm meant to sting crept into anything you\u2019ve said lately?',
    soundsLike: 'Mockery, eye-rolls, sarcasm meant to sting',
    selfCheck: 'Am I trying to feel above them right now?',
    tryInstead: 'Say the specific thing you appreciate instead.',
    example: '"I noticed you got the baby down early \u2014 thank you."',
  },
  {
    id: 'wf-defensiveness',
    formalName: 'Defensiveness',
    label: 'Deflecting, not owning',
    noticedPrompt: 'Have you caught yourself deflecting instead of owning your part lately?',
    soundsLike: '"That\u2019s not my fault" / "Well you did X first"',
    selfCheck: 'Is any part of this actually on me?',
    tryInstead: 'Own the smallest true piece, out loud.',
    example: '"I can see how my part made that worse."',
  },
  {
    id: 'wf-stonewalling',
    formalName: 'Stonewalling',
    label: 'Shutting down, not stepping back',
    noticedPrompt: 'Have you been going quiet or walking away instead of pausing and coming back?',
    soundsLike: 'Silence, walking off, going flat',
    selfCheck: 'Am I too flooded to actually be here right now?',
    tryInstead: 'Name the break and promise a return.',
    example: '"I\u2019m overwhelmed. Can we pause and come back in twenty minutes?"',
  },
];
