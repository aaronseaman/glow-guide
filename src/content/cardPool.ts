import type { FamilySlot, Rarity } from '../db/types';

/**
 * A card's fixed definition. Every card here represents something that already
 * exists in the app — a guide, a garden item, a milestone — rather than being a
 * parallel content system invented just for the collection layer. copiesOwned and
 * unlock state live separately in db (CollectibleCardState), so this file can be
 * edited freely without touching anyone's saved progress.
 */
export interface CardDefinition {
  id: string;
  name: string;
  description: string;
  rarity: Rarity;
  familySlot: FamilySlot;
  /** Reuses an existing art asset id from public/art/ — see the card frame system,
   *  which composites card-frame-<rarity>.webp over this artwork via CSS layering
   *  rather than generating a flattened image per card. */
  artId: string;
}

export const CARD_POOL: CardDefinition[] = [
  // ---------- common ----------
  { id: 'card-primroses', name: 'Primroses', description: 'First flowers of the year, stubborn about cold.', rarity: 'common', familySlot: 'shared', artId: 'world-garden-primroses' },
  { id: 'card-fern-corner', name: 'Fern corner', description: 'Somewhere shaded to sit.', rarity: 'common', familySlot: 'shared', artId: 'world-garden-fern' },
  { id: 'card-dawn-sky', name: 'Dawn sky', description: 'The one you have seen a lot of lately.', rarity: 'common', familySlot: 'mother', artId: 'world-sky-dawn' },
  { id: 'card-rain-sky', name: 'Soft rain', description: 'Grey is allowed to be nice.', rarity: 'common', familySlot: 'family', artId: 'world-sky-rain' },
  { id: 'card-scarf', name: 'Knitted scarf', description: 'For your guide. Slightly wonky.', rarity: 'common', familySlot: 'family', artId: 'world-acc-scarf' },
  { id: 'card-satchel', name: 'Little satchel', description: 'Carries things you forgot.', rarity: 'common', familySlot: 'partner', artId: 'world-acc-satchel' },

  // ---------- rare ----------
  { id: 'card-pond', name: 'Small pond', description: 'Two fish. They are fine without you.', rarity: 'rare', familySlot: 'shared', artId: 'world-garden-pond' },
  { id: 'card-lantern-path', name: 'Lantern path', description: 'For the 3am visits.', rarity: 'rare', familySlot: 'mother', artId: 'world-garden-lanterns' },
  { id: 'card-night-sky', name: 'Deep night', description: 'Where your constellation lives.', rarity: 'rare', familySlot: 'mother', artId: 'world-sky-night' },
  { id: 'card-flower-crown', name: 'Flower crown', description: 'Entirely unnecessary.', rarity: 'rare', familySlot: 'family', artId: 'world-acc-crown' },
  { id: 'card-lantern-acc', name: 'Small lantern', description: 'For the night shift.', rarity: 'rare', familySlot: 'partner', artId: 'world-acc-lantern' },
  { id: 'card-what-helps', name: 'What helps me', description: 'Your own evidence, collected.', rarity: 'rare', familySlot: 'mother', artId: 'world-insight-card' },

  // ---------- epic ----------
  { id: 'card-blossom-tree', name: 'Blossom tree', description: 'Drops petals for about a week a year.', rarity: 'epic', familySlot: 'shared', artId: 'world-garden-blossom' },
  { id: 'card-amethyst', name: 'Amethyst cluster', description: 'Hums very faintly.', rarity: 'epic', familySlot: 'family', artId: 'world-crystal-amethyst' },
  { id: 'card-rose-quartz', name: 'Rose quartz', description: 'Warm to touch.', rarity: 'epic', familySlot: 'partner', artId: 'world-crystal-rose' },
  { id: 'card-clear-spire', name: 'Clear spire', description: 'Catches whatever light there is.', rarity: 'epic', familySlot: 'shared', artId: 'world-crystal-clear' },

  // ---------- legendary ----------
  { id: 'card-aurora', name: 'Aurora', description: 'Unreasonable, and worth it.', rarity: 'legendary', familySlot: 'family', artId: 'world-sky-aurora' },
  { id: 'card-guide-maple', name: 'Maple', description: 'Your gentle guide, however she reached you.', rarity: 'legendary', familySlot: 'mother', artId: 'guide-maple-idle-front' },
  { id: 'card-guide-sora', name: 'Sora', description: 'Keeps you company at 3am without making it a thing.', rarity: 'legendary', familySlot: 'family', artId: 'guide-sora-idle-front' },
];

export const CARD_POOL_BY_ID: Record<string, CardDefinition> = Object.fromEntries(
  CARD_POOL.map((c) => [c.id, c]),
);

export const CARDS_BY_RARITY: Record<Rarity, CardDefinition[]> = {
  common: CARD_POOL.filter((c) => c.rarity === 'common'),
  rare: CARD_POOL.filter((c) => c.rarity === 'rare'),
  epic: CARD_POOL.filter((c) => c.rarity === 'epic'),
  legendary: CARD_POOL.filter((c) => c.rarity === 'legendary'),
};
