import type { AttemptOutcome, Helpfulness, SafetyLevel, Wallet } from '../db/types';

/**
 * The economy has one rule above all others: participation is rewarded, outcomes are not.
 *
 *   - Every honest interaction pays. "Nothing in me today" pays the same participation
 *     reward as a completed quest of the same size.
 *   - A bad mood never reduces a reward. A good mood never increases one.
 *   - Nothing is ever deducted. There is no way to lose currency, and no streaks to break.
 *   - Above a small number of meaningful interactions the payout tapers to zero, and the
 *     guide says so out loud. This is the anti-engagement valve, not a paywall.
 *   - In crisis mode the economy is switched off entirely.
 */

export const PARTICIPATION_COINS = 5;
export const CHECK_IN_STARS = 1;

/** Interactions per day before the taper starts, and where it reaches zero. */
export const TAPER_START = 4;
export const TAPER_END = 7;

export interface RewardInput {
  outcome: AttemptOutcome;
  helpfulness: Helpfulness;
  baseCoins: number;
  baseGems?: number;
  /** How many rewarded interactions have already happened today. */
  interactionsToday: number;
  safetyLevel: SafetyLevel;
}

export interface RewardResult {
  coins: number;
  gems: number;
  stars: number;
  tapered: boolean;
  /** True when the guide should say "you've done enough here today". */
  enoughForToday: boolean;
  suppressedByCrisis: boolean;
}

export function isCrisis(level: SafetyLevel): boolean {
  return level === 'urgent' || level === 'human-support';
}

export function taperMultiplier(interactionsToday: number): number {
  if (interactionsToday < TAPER_START) return 1;
  if (interactionsToday >= TAPER_END) return 0;
  const span = TAPER_END - TAPER_START;
  return (TAPER_END - interactionsToday) / span;
}

export function calculateReward(input: RewardInput): RewardResult {
  const { outcome, baseCoins, baseGems = 0, interactionsToday, safetyLevel } = input;

  if (isCrisis(safetyLevel)) {
    return {
      coins: 0,
      gems: 0,
      stars: 0,
      tapered: false,
      enoughForToday: false,
      suppressedByCrisis: true,
    };
  }

  // Any honest answer earns at least the participation reward, including declining.
  const earned = outcome === 'completed' ? baseCoins : PARTICIPATION_COINS;
  const gems = outcome === 'completed' ? baseGems : 0;

  const mult = taperMultiplier(interactionsToday);
  const coins = Math.max(0, Math.round(earned * mult));

  return {
    coins,
    gems: mult > 0 ? gems : 0,
    stars: CHECK_IN_STARS,
    tapered: mult < 1 && mult > 0,
    enoughForToday: mult === 0,
    suppressedByCrisis: false,
  };
}

/** Applies a reward to a wallet. Currency can never go negative; stars can never go down. */
export function applyReward(wallet: Wallet, r: { coins: number; gems: number; stars: number }): Wallet {
  return {
    ...wallet,
    coins: Math.max(0, wallet.coins + Math.max(0, r.coins)),
    gems: Math.max(0, wallet.gems + Math.max(0, r.gems)),
    stars: wallet.stars + Math.max(0, r.stars),
    lifetimeCoins: wallet.lifetimeCoins + Math.max(0, r.coins),
    lifetimeGems: wallet.lifetimeGems + Math.max(0, r.gems),
  };
}

/** Spending. Refuses rather than going negative. */
export function spend(wallet: Wallet, cost: { coins?: number; gems?: number }): Wallet | null {
  const coins = cost.coins ?? 0;
  const gems = cost.gems ?? 0;
  if (coins < 0 || gems < 0) return null;
  if (wallet.coins < coins || wallet.gems < gems) return null;
  return { ...wallet, coins: wallet.coins - coins, gems: wallet.gems - gems };
}
