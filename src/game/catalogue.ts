/**
 * Everything the world can become. No paid currency, no ads, no timers, no loot boxes
 * in the gambling sense: chests are opened with earned gems, always give something, and
 * never show a near-miss animation or a countdown.
 */
export type ItemCategory = 'garden' | 'sky' | 'crystal' | 'accessory' | 'insight' | 'story';

export interface CatalogueItem {
  id: string;
  name: string;
  category: ItemCategory;
  blurb: string;
  cost: { coins?: number; gems?: number };
  artId: string;
  /** Milestone-only items cannot be bought. */
  giftOnly?: boolean;
}

export const CATALOGUE: CatalogueItem[] = [
  { id: 'garden-primroses', name: 'Primroses', category: 'garden', blurb: 'First flowers of the year, stubborn about cold.', cost: { coins: 40 }, artId: 'world-garden-primroses' },
  { id: 'garden-fern-corner', name: 'Fern corner', category: 'garden', blurb: 'Somewhere shaded to sit.', cost: { coins: 60 }, artId: 'world-garden-fern' },
  { id: 'garden-pond', name: 'Small pond', category: 'garden', blurb: 'Two fish. They are fine without you.', cost: { coins: 120, gems: 2 }, artId: 'world-garden-pond' },
  { id: 'garden-lantern-path', name: 'Lantern path', category: 'garden', blurb: 'For the 3am visits.', cost: { coins: 150, gems: 2 }, artId: 'world-garden-lanterns' },
  { id: 'garden-blossom-tree', name: 'Blossom tree', category: 'garden', blurb: 'Drops petals for about a week a year.', cost: { coins: 220, gems: 4 }, artId: 'world-garden-blossom' },

  { id: 'sky-dawn', name: 'Dawn sky', category: 'sky', blurb: 'The one you have seen a lot of lately.', cost: { coins: 80 }, artId: 'world-sky-dawn' },
  { id: 'sky-rain', name: 'Soft rain', category: 'sky', blurb: 'Grey is allowed to be nice.', cost: { coins: 80 }, artId: 'world-sky-rain' },
  { id: 'sky-stars', name: 'Deep night', category: 'sky', blurb: 'Where your constellation lives.', cost: { coins: 140, gems: 2 }, artId: 'world-sky-night' },
  { id: 'sky-aurora', name: 'Aurora', category: 'sky', blurb: 'Unreasonable, and worth it.', cost: { coins: 300, gems: 6 }, artId: 'world-sky-aurora' },

  { id: 'crystal-amethyst', name: 'Amethyst cluster', category: 'crystal', blurb: 'Hums very faintly.', cost: { gems: 3 }, artId: 'world-crystal-amethyst' },
  { id: 'crystal-rose', name: 'Rose quartz', category: 'crystal', blurb: 'Warm to touch.', cost: { gems: 4 }, artId: 'world-crystal-rose' },
  { id: 'crystal-clear', name: 'Clear spire', category: 'crystal', blurb: 'Catches whatever light there is.', cost: { gems: 6 }, artId: 'world-crystal-clear' },

  { id: 'acc-scarf', name: 'Knitted scarf', category: 'accessory', blurb: 'For your guide. Slightly wonky.', cost: { coins: 60 }, artId: 'world-acc-scarf' },
  { id: 'acc-satchel', name: 'Little satchel', category: 'accessory', blurb: 'Carries things you forgot.', cost: { coins: 90 }, artId: 'world-acc-satchel' },
  { id: 'acc-flower-crown', name: 'Flower crown', category: 'accessory', blurb: 'Entirely unnecessary.', cost: { coins: 110, gems: 1 }, artId: 'world-acc-crown' },
  { id: 'acc-lantern', name: 'Small lantern', category: 'accessory', blurb: 'For the night shift.', cost: { coins: 130, gems: 1 }, artId: 'world-acc-lantern' },

  { id: 'insight-what-helps', name: 'What helps me', category: 'insight', blurb: 'Your own evidence, collected.', cost: { coins: 100 }, artId: 'world-insight-card' },
  { id: 'insight-hard-days', name: 'On hard days', category: 'insight', blurb: 'The three things that have worked before.', cost: { coins: 100 }, artId: 'world-insight-hard' },

  { id: 'story-ch1', name: 'Chapter one: the path in', category: 'story', blurb: 'How your guide came to be here.', cost: { coins: 0 }, artId: 'story-ch1', giftOnly: true },
  { id: 'story-ch2', name: 'Chapter two: the long night', category: 'story', blurb: 'Unlocked by showing up on a hard day.', cost: { coins: 0 }, artId: 'story-ch2', giftOnly: true },
  { id: 'story-ch3', name: 'Chapter three: the asking', category: 'story', blurb: 'Unlocked the first time you ask for help.', cost: { coins: 0 }, artId: 'story-ch3', giftOnly: true },
];

export const CATALOGUE_BY_ID = new Map(CATALOGUE.map((i) => [i.id, i]));

/* ---------------- Chests ---------------- */

export interface ChestDefinition {
  id: string;
  name: string;
  cost: { gems: number };
  /** Every chest gives one item plus a coin bonus. Nothing can come up empty. */
  pool: string[];
  coinBonus: [number, number];
  artId: string;
}

export const CHESTS: ChestDefinition[] = [
  {
    id: 'chest-small',
    name: 'Little chest',
    cost: { gems: 3 },
    pool: ['garden-primroses', 'garden-fern-corner', 'sky-dawn', 'sky-rain', 'acc-scarf'],
    coinBonus: [20, 60],
    artId: 'econ-chest-small',
  },
  {
    id: 'chest-large',
    name: 'Good chest',
    cost: { gems: 8 },
    pool: ['garden-pond', 'garden-lantern-path', 'sky-stars', 'crystal-amethyst', 'acc-satchel', 'acc-flower-crown'],
    coinBonus: [60, 140],
    artId: 'econ-chest-large',
  },
];

export interface ChestResult {
  itemId: string;
  coins: number;
}

/**
 * Deterministic given a random source, so it can be tested. Items the mother already owns
 * are removed from the pool first; if she owns all of them the chest pays extra coins.
 */
export function openChest(chest: ChestDefinition, owned: Set<string>, rnd: () => number = Math.random): ChestResult {
  const available = chest.pool.filter((id) => !owned.has(id));
  const [lo, hi] = chest.coinBonus;
  const coins = lo + Math.floor(rnd() * (hi - lo + 1));
  if (available.length === 0) {
    return { itemId: '', coins: coins * 2 };
  }
  const itemId = available[Math.floor(rnd() * available.length)];
  return { itemId, coins };
}
