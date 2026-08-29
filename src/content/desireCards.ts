/**
 * Desire Cards. One prompt at a time, read aloud, no wrong answers, nothing saved.
 * Register matches the rest of the app: plain, warm, never explicit.
 */
export interface DesireCard {
  id: string;
  text: string;
}

export const DESIRE_CARDS: DesireCard[] = [
  { id: 'desire-wanted', text: 'What makes you feel most wanted?' },
  { id: 'desire-relax-touch', text: 'What kind of touch actually helps you relax?' },
  { id: 'desire-transition', text: 'What helps you leave the day behind and arrive here, with me?' },
  { id: 'desire-revisit', text: 'Is there something we used to do that you\u2019d like to bring back?' },
  { id: 'desire-closest', text: 'When do you feel closest to me?' },
  { id: 'desire-flirting', text: 'What kind of flirting actually lands for you?' },
  { id: 'desire-asking', text: 'What would make it easier for you to ask for what you want?' },
  { id: 'desire-attractive', text: 'When did you last feel really attractive? What was happening?' },
  { id: 'desire-slow-down', text: 'What would it look like for us to slow down together tonight?' },
  { id: 'desire-noticed', text: 'What\u2019s something about you that you wish I noticed more?' },
  { id: 'desire-safe', text: 'What makes you feel safest being honest with me?' },
  { id: 'desire-curious', text: 'What\u2019s something you\u2019re curious about but haven\u2019t said out loud?' },
];
