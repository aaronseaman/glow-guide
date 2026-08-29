import { useState } from 'preact/hooks';
import { Art, Button, Purse, Sheet } from '../components/ui';
import { Glyph } from '../icons/Glyph';
import { CARD_POOL, type CardDefinition } from '../content/cardPool';
import type { Rarity } from '../db/types';
import { useApp } from '../state/store';

const RARITY_LABEL: Record<Rarity, string> = {
  common: 'Common',
  rare: 'Rare',
  epic: 'Epic',
  legendary: 'Legendary',
};

const FAMILY_LABEL: Record<CardDefinition['familySlot'], string> = {
  mother: 'Yours',
  partner: "Partner's",
  shared: 'Shared',
  family: 'Family',
};

/**
 * The collection grid. Deliberately no completion counter ("N of 32") anywhere on
 * this screen — collecting is the byproduct of pulling, not a target to chase, the
 * same principle that already governs milestones and badges elsewhere in the app.
 */
export function Collection({ onExit, onSummon }: { onExit: () => void; onSummon: () => void }) {
  const { wallet, cardStates } = useApp();
  const [selected, setSelected] = useState<CardDefinition | null>(null);

  if (!wallet) return null;
  const stateFor = (id: string) => cardStates.find((c) => c.id === id);

  return (
    <div class="gacha-screen">
      <Art id="gacha-bg-scene" alt="" width={1536} height={1024} className="gacha-screen__bg" />
      <div class="row row--between">
        <button class="icon-btn icon-btn--on-gold" onClick={onExit} aria-label="Back">
          <Glyph name="back" size={22} />
        </button>
        <h2 class="h-sm h-sm--on-gold">Collection</h2>
        <Purse coins={wallet.coins} gems={wallet.gems} />
      </div>

      <Button full glyph="gem" onClick={onSummon}>
        Open the Summon
      </Button>

      <div class="card-grid">
        {CARD_POOL.map((def) => {
          const s = stateFor(def.id);
          const unlocked = Boolean(s?.isUnlocked);
          return (
            <button
              key={def.id}
              class={`gacha-card gacha-card--${def.rarity} ${unlocked ? '' : 'is-locked'}`}
              onClick={() => setSelected(def)}
              aria-label={unlocked ? def.name : `${def.name}, locked`}
            >
              <Art id={def.artId} alt="" width={140} height={196} className="gacha-card__art" />
              <Art id={`card-frame-${def.rarity}`} alt="" width={140} height={196} className="gacha-card__frame" />
              {!unlocked && <Art id="lock-padlock" alt="" width={32} height={32} className="gacha-card__lock" />}
              {unlocked && <span class="gacha-card__badge">{FAMILY_LABEL[def.familySlot]}</span>}
              {unlocked && s && s.copiesOwned > 1 && <span class="gacha-card__copies">×{s.copiesOwned}</span>}
              <span class="gacha-card__name">{unlocked ? def.name : '?'}</span>
            </button>
          );
        })}
      </div>

      <Sheet open={selected !== null} onClose={() => setSelected(null)} title={selected?.name ?? ''}>
        {selected && (
          <div class="card-detail">
            <div class={`gacha-card gacha-card--${selected.rarity} gacha-card--large`}>
              <Art id={selected.artId} alt="" width={220} height={308} className="gacha-card__art" />
              <Art id={`card-frame-${selected.rarity}`} alt="" width={220} height={308} className="gacha-card__frame" />
              {!stateFor(selected.id)?.isUnlocked && (
                <Art id="lock-padlock" alt="" width={44} height={44} className="gacha-card__lock" />
              )}
            </div>
            <p class="fine">
              {RARITY_LABEL[selected.rarity]} &middot; {FAMILY_LABEL[selected.familySlot]}
            </p>
            {stateFor(selected.id)?.isUnlocked ? (
              <p>{selected.description}</p>
            ) : (
              <p class="fine">Not pulled yet. Everything here comes from the Summon.</p>
            )}
            <Button full onClick={() => setSelected(null)}>
              Close
            </Button>
          </div>
        )}
      </Sheet>
    </div>
  );
}
