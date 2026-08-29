import { useState } from 'preact/hooks';
import { Art, Button, Purse, RewardBurst } from '../components/ui';
import { Glyph } from '../icons/Glyph';
import { PITY_THRESHOLD, PULL_COST } from '../game/gacha';
import type { Rarity } from '../db/types';
import { clearLastReward, pullCard, pullsSinceEpicOrBetter, useApp } from '../state/store';
import type { PullOutcome } from '../state/store';

const RARITY_LABEL: Record<Rarity, string> = {
  common: 'Common',
  rare: 'Rare',
  epic: 'Epic',
  legendary: 'Legendary',
};

const EFFECT_ASSET: Partial<Record<Rarity, string>> = {
  common: 'effect-sparkle-common',
  epic: 'effect-glow-epic',
  legendary: 'effect-burst-legendary',
};

type Phase = 'idle' | 'shaking' | 'opening' | 'result';

/**
 * The chest-opening ceremony: shake, crack open, light spills out, the card rises
 * and flips face-up. The outcome underneath is the weighted-random pull from
 * game/gacha.ts, gated by crisis mode exactly like every other reward path in this
 * app (see pullCard() in state/store.ts) — the ceremony is presentation only.
 */
export function Summon({ onExit, onCollection }: { onExit: () => void; onCollection: () => void }) {
  const { wallet, lastReward, safety } = useApp();
  const [phase, setPhase] = useState<Phase>('idle');
  const [outcome, setOutcome] = useState<PullOutcome | null>(null);
  const [message, setMessage] = useState('');

  if (!wallet || !safety) return null;

  const sincePity = pullsSinceEpicOrBetter();
  const pityRatio = Math.min(1, sincePity / PITY_THRESHOLD);

  async function summon() {
    setMessage('');
    setPhase('shaking');
    const result = await pullCard();
    if (!result.ok) {
      setPhase('idle');
      setMessage(result.message ?? '');
      return;
    }
    setOutcome(result);
    // Shake, then the lid opens, then the card is revealed — three short beats
    // rather than one, so the moment has some shape to it without ever feeling
    // like a loading spinner.
    window.setTimeout(() => setPhase('opening'), 550);
    window.setTimeout(() => setPhase('result'), 1050);
  }

  function again() {
    setPhase('idle');
    setOutcome(null);
  }

  return (
    <div class="gacha-screen gacha-screen--summon">
      <Art id="gacha-bg-scene" alt="" width={1536} height={1024} className="gacha-screen__bg" />
      <div class="row row--between">
        <button class="icon-btn icon-btn--on-gold" onClick={onExit} aria-label="Back">
          <Glyph name="back" size={22} />
        </button>
        <Purse coins={wallet.coins} gems={wallet.gems} />
      </div>

      {(phase === 'idle' || phase === 'shaking' || phase === 'opening') && (
        <>
          <div class={`summon-chest ${phase === 'shaking' ? 'is-shaking' : ''} ${phase === 'opening' ? 'is-open' : ''}`}>
            <Art id="chest-closed" alt="" width={220} height={220} className="summon-chest__closed" />
            <Art id="chest-open" alt="" width={220} height={220} className="summon-chest__open" />
          </div>

          <p class="fine fine--on-gold centre">{PULL_COST.gems} gems per pull</p>

          <div class="pity-track">
            <Art id="pity-meter-frame" alt="" width={280} height={28} />
            <div class="pity-track__fill" style={{ width: `${pityRatio * 100}%` }} />
          </div>
          <p class="fine fine--on-gold centre">
            {sincePity >= PITY_THRESHOLD
              ? 'Next pull is guaranteed epic or better.'
              : `${PITY_THRESHOLD - sincePity} pulls until a guaranteed epic or better.`}
          </p>

          <Button full glyph="gem" disabled={phase !== 'idle'} onClick={summon}>
            {phase === 'idle' ? 'Pull' : 'Opening\u2026'}
          </Button>
          {message && <p class="fine fine--on-gold centre">{message}</p>}

          <Button variant="quiet" full onClick={onCollection}>
            See the collection
          </Button>
        </>
      )}

      {phase === 'result' && outcome?.card && (
        <div class="summon-result">
          <div class={`gacha-card gacha-card--${outcome.rarity} gacha-card--reveal gacha-card--large`}>
            <Art id={outcome.card.artId} alt="" width={220} height={308} className="gacha-card__art" />
            <Art id={`card-frame-${outcome.rarity}`} alt="" width={220} height={308} className="gacha-card__frame" />
            {outcome.rarity && EFFECT_ASSET[outcome.rarity] && (
              <Art id={EFFECT_ASSET[outcome.rarity]!} alt="" width={280} height={280} className="gacha-card__effect" />
            )}
            {!outcome.wasDuplicate && <Art id="ribbon-banner-plain" alt="New card" width={140} height={49} className="gacha-card__ribbon" />}
          </div>

          <h2 class="prompt prompt--on-gold">{outcome.card.name}</h2>
          <p class="fine fine--on-gold centre">{RARITY_LABEL[outcome.rarity!]}</p>

          {outcome.wasDuplicate ? (
            <p class="fine fine--on-gold centre">
              You already had this one — {outcome.refundCoins} coins instead.
            </p>
          ) : (
            <p class="fine fine--on-gold centre">New in the collection.</p>
          )}

          <Button full onClick={again}>
            Pull again
          </Button>
          <Button variant="quiet" full onClick={onCollection}>
            See the collection
          </Button>
        </div>
      )}

      {lastReward && <RewardBurst coins={lastReward.coins} gems={lastReward.gems} onDone={clearLastReward} />}
    </div>
  );
}
