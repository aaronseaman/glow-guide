import { CARD_POOL_BY_ID, CARDS_BY_RARITY, type CardDefinition } from '../content/cardPool';
import type { Rarity } from '../db/types';

/** Cost of a single pull. Gems only — the "harder" currency, earned more slowly than
 *  coins, so a pull feels like spending something that took real showing-up to get. */
export const PULL_COST = { gems: 15 };

/** A duplicate never lands as nothing — it converts to coins on the spot, scaled by
 *  the rarity that was pulled, so a "bad" pull is still visibly worth something. */
export const DUPLICATE_REFUND: Record<Rarity, number> = {
  common: 10,
  rare: 25,
  epic: 60,
  legendary: 150,
};

/**
 * Weighted odds. Sums to 100. Legendary is deliberately rare — that scarcity is what
 * makes the reveal moment land — but never so rare that the pity counter below would
 * need an unreasonable number of pulls to guarantee one.
 */
export const RARITY_WEIGHTS: Record<Rarity, number> = {
  common: 60,
  rare: 28,
  epic: 10,
  legendary: 2,
};

/**
 * A soft pity counter: if it has been this many pulls since the last epic-or-better,
 * the next pull is forced up to at least epic. This bounds the worst-case losing
 * streak without touching the odds on any pull that doesn't hit the threshold — the
 * randomness itself is untouched; this only caps how bad the tail can get.
 */
export const PITY_THRESHOLD = 20;

const RARITY_ORDER: Rarity[] = ['common', 'rare', 'epic', 'legendary'];
function rank(r: Rarity): number {
  return RARITY_ORDER.indexOf(r);
}

export function pickRarity(pullsSinceEpicOrBetter: number, rnd: () => number = Math.random): Rarity {
  if (pullsSinceEpicOrBetter >= PITY_THRESHOLD) {
    // Forced floor of epic — still randomly chooses between epic and legendary at
    // their relative weights, so pity guarantees a floor, not a fixed outcome.
    const epicWeight = RARITY_WEIGHTS.epic;
    const legendaryWeight = RARITY_WEIGHTS.legendary;
    return rnd() * (epicWeight + legendaryWeight) < epicWeight ? 'epic' : 'legendary';
  }

  const total = RARITY_WEIGHTS.common + RARITY_WEIGHTS.rare + RARITY_WEIGHTS.epic + RARITY_WEIGHTS.legendary;
  let roll = rnd() * total;
  for (const r of RARITY_ORDER) {
    roll -= RARITY_WEIGHTS[r];
    if (roll < 0) return r;
  }
  return 'common'; // unreachable given the weights above, but keeps the function total
}

/**
 * Picks a specific card within a rarity tier. Prefers a card the family doesn't own
 * yet in that tier, so a pull isn't more likely to be a pure duplicate than it needs
 * to be — but if every card in the tier is already owned, still returns one, because
 * a pull must never come back empty.
 */
export function pickCard(
  rarity: Rarity,
  ownedIds: Set<string>,
  rnd: () => number = Math.random,
): CardDefinition {
  const pool = CARDS_BY_RARITY[rarity];
  const unowned = pool.filter((c) => !ownedIds.has(c.id));
  const from = unowned.length > 0 ? unowned : pool;
  return from[Math.floor(rnd() * from.length)];
}

export interface PullResult {
  card: CardDefinition;
  rarity: Rarity;
  wasDuplicate: boolean;
  pityTriggered: boolean;
}

export function pull(pullsSinceEpicOrBetter: number, ownedIds: Set<string>, rnd: () => number = Math.random): PullResult {
  const rarity = pickRarity(pullsSinceEpicOrBetter, rnd);
  const card = pickCard(rarity, ownedIds, rnd);
  return {
    card,
    rarity,
    wasDuplicate: ownedIds.has(card.id),
    pityTriggered: pullsSinceEpicOrBetter >= PITY_THRESHOLD,
  };
}

/** Resets to 0 on an epic+ pull, otherwise increments — the running counter that
 *  drives the pity threshold above. */
export function nextPullsSinceEpic(current: number, resultRarity: Rarity): number {
  return rank(resultRarity) >= rank('epic') ? 0 : current + 1;
}

export function cardDefinition(id: string): CardDefinition | undefined {
  return CARD_POOL_BY_ID[id];
}
