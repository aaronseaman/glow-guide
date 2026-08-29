/**
 * Connection Challenges. Small dares, most of them not sexual — connection itself is
 * treated as worth its own category, not just a lead-up to something else.
 */
export interface ConnectionChallenge {
  id: string;
  text: string;
  /** So the shuffle can mix categories rather than clustering all-sexual or all-not. */
  sexual: boolean;
}

export const CONNECTION_CHALLENGES: ConnectionChallenge[] = [
  { id: 'challenge-long-kiss', text: 'A long kiss, not expecting it to lead anywhere.', sexual: false },
  { id: 'challenge-attractive-thing', text: 'Tell your partner one thing they do that makes you feel attracted to them.', sexual: false },
  { id: 'challenge-ten-min-touch', text: 'Ten minutes of touching or cuddling, phones somewhere else entirely.', sexual: false },
  { id: 'challenge-ask-affection', text: 'Ask what kind of affection would feel good tonight, before doing anything.', sexual: false },
  { id: 'challenge-still-exciting', text: 'Tell your partner something you still find exciting about them.', sexual: false },
  { id: 'challenge-no-outcome-hour', text: 'Plan an hour together with no predetermined outcome.', sexual: false },
  { id: 'challenge-eye-contact-minute', text: 'A full minute of eye contact, no talking.', sexual: false },
  { id: 'challenge-write-note', text: 'Leave a short note somewhere they\u2019ll find it later today.', sexual: false },
  { id: 'challenge-slow-hello', text: 'Greet each other like it\u2019s been a week, even if it\u2019s been an hour.', sexual: false },
  { id: 'challenge-initiate', text: 'One of you initiates something intimate tonight \u2014 the other just receives it.', sexual: true },
  { id: 'challenge-say-want', text: 'Say one specific thing you want tonight, out loud, before it happens.', sexual: true },
  { id: 'challenge-new-place-touch', text: 'Touch somewhere you don\u2019t usually start.', sexual: true },
];
