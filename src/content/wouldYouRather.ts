/**
 * Would You Rather. Two options, tapped by whoever's answering — "My choice",
 * "Partner's choice", "We agree", or "Skip". Nothing is stored beyond the fact that
 * the pair was shown; answers themselves are never saved, same as the guessing game.
 */
export interface WouldYouRatherPair {
  id: string;
  optionA: string;
  optionB: string;
}

export const WOULD_YOU_RATHER: WouldYouRatherPair[] = [
  { id: 'wyr-slow-spontaneous', optionA: 'Slow and romantic', optionB: 'Spontaneous and playful' },
  { id: 'wyr-morning-evening', optionA: 'Morning', optionB: 'Evening' },
  { id: 'wyr-massage-shower', optionA: 'A massage', optionB: 'A shower together' },
  { id: 'wyr-planned-surprise', optionA: 'A planned date', optionB: 'A surprise' },
  { id: 'wyr-give-receive', optionA: 'Giving affection', optionB: 'Receiving affection' },
  { id: 'wyr-talk-quiet', optionA: 'Talking through it', optionB: 'Quiet the whole time' },
  { id: 'wyr-home-away', optionA: 'Somewhere familiar', optionB: 'Somewhere new' },
  { id: 'wyr-lead-follow', optionA: 'Taking the lead', optionB: 'Being led' },
  { id: 'wyr-slow-build-quick', optionA: 'A slow build all evening', optionB: 'Quick and unplanned' },
  { id: 'wyr-words-touch', optionA: 'Being told', optionB: 'Being shown' },
];
