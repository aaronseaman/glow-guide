import { useState } from 'preact/hooks';
import { Art, Button, Card, Purse } from '../components/ui';
import { CATALOGUE, CHESTS, type ItemCategory } from '../game/catalogue';
import { buyItem, openChestNow, useApp } from '../state/store';

const CATEGORY_LABELS: Record<ItemCategory, string> = {
  garden: 'Garden',
  sky: 'Sky',
  crystal: 'Crystals',
  accessory: 'For your guide',
  insight: 'Insight cards',
  story: 'Story',
};

/**
 * Everything costs earned currency only. There is no way to spend money in Glow Guide,
 * no timers, no limited offers, and chests never come up empty.
 */
export function Shop({ onCollection }: { onCollection: () => void }) {
  const { wallet, unlocks } = useApp();
  const [message, setMessage] = useState('');
  if (!wallet) return null;

  const owned = new Set(unlocks.map((u) => u.id));
  const categories = Object.keys(CATEGORY_LABELS) as ItemCategory[];

  return (
    <div class="shop">
      <div class="row row--between">
        <h2 class="h-sm">The little shop</h2>
        <Purse coins={wallet.coins} gems={wallet.gems} />
      </div>

      <Card tone="deep">
        <h3 class="h-sm h-sm--on-deep">Collection</h3>
        <p class="fine fine--on-deep">A different kind of shelf — cards found by opening the Summon.</p>
        <Button full onClick={onCollection}>
          Open the Collection
        </Button>
      </Card>

      {message && (
        <Card tone="soft">
          <p>{message}</p>
        </Card>
      )}

      <Card tone="warm">
        <h3 class="h-sm">Chests</h3>
        <p class="fine">Always gives something. No timers, no near misses, nothing to buy with money.</p>
        <div class="chest-row">
          {CHESTS.map((c) => (
            <div key={c.id} class="chest">
              <Art id={c.artId} alt={c.name} width={80} height={80} />
              <b>{c.name}</b>
              <span class="fine">{c.cost.gems} gems</span>
              <Button
                variant="secondary"
                onClick={async () => {
                  const r = await openChestNow(c);
                  setMessage(
                    r.ok
                      ? r.itemId
                        ? `Opened. Something new for the garden, and ${r.coins} coins.`
                        : `You already have everything in this one, so it paid ${r.coins} coins instead.`
                      : (r.message ?? 'Not yet.'),
                  );
                }}
              >
                Open
              </Button>
            </div>
          ))}
        </div>
      </Card>

      {categories.map((cat) => {
        const items = CATALOGUE.filter((i) => i.category === cat);
        if (!items.length) return null;
        return (
          <Card key={cat}>
            <h3 class="h-sm">{CATEGORY_LABELS[cat]}</h3>
            <div class="shop-grid">
              {items.map((item) => {
                const have = owned.has(item.id);
                return (
                  <div key={item.id} class={`shop-item ${have ? 'is-owned' : ''}`}>
                    <Art id={item.artId} alt={item.name} width={72} height={72} />
                    <b>{item.name}</b>
                    <span class="fine">{item.blurb}</span>
                    {have ? (
                      <span class="pill">Yours</span>
                    ) : item.giftOnly ? (
                      <span class="pill pill--quiet">A gift, later</span>
                    ) : (
                      <Button
                        variant="quiet"
                        onClick={async () => {
                          const r = await buyItem(item.id);
                          setMessage(r.ok ? `${item.name} added to your world.` : (r.message ?? ''));
                        }}
                      >
                        {item.cost.coins ? `${item.cost.coins} coins` : ''}
                        {item.cost.coins && item.cost.gems ? ' + ' : ''}
                        {item.cost.gems ? `${item.cost.gems} gems` : ''}
                      </Button>
                    )}
                  </div>
                );
              })}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
