import { useState } from 'preact/hooks';
import { Button, Card, RewardBurst, Screen } from '../components/ui';
import { PREFERENCE_CATEGORIES, PREFERENCE_ITEMS_BY_CATEGORY, type PreferenceValue } from '../content/intimacyPreferenceItems';
import { clearLastReward, recordIntimacyPreference, useApp } from '../state/store';

const VALUE_LABELS: { id: PreferenceValue; label: string }[] = [
  { id: 'yes', label: 'Yes' },
  { id: 'curious', label: 'Curious' },
  { id: 'maybe', label: 'Depends' },
  { id: 'no', label: 'No' },
  { id: 'skip', label: 'Skip' },
];

/**
 * The checklist itself. Answering is entirely optional, item by item, and can be
 * stopped at any point — Sexy Time works with a partial list. "No" is the only
 * permanent answer here; everything else only ever shapes what gets suggested, never
 * what happens between two people in the moment.
 */
export function IntimacyPreferences({ onDone }: { onDone: () => void }) {
  const { intimacyPreferences, lastReward } = useApp();
  const [categoryIndex, setCategoryIndex] = useState(0);
  const answered = new Map(intimacyPreferences.map((p) => [p.id, p.value]));

  const category = PREFERENCE_CATEGORIES[categoryIndex];
  const items = PREFERENCE_ITEMS_BY_CATEGORY[category.id];
  const isLast = categoryIndex === PREFERENCE_CATEGORIES.length - 1;

  return (
    <Screen title="Likes & no-thank-yous" onBack={onDone}>
      <Card tone="soft">
        <p>
          A one-time checklist so Sexy Time only ever suggests things you're open to. Anything you mark
          "no" is removed for good — nobody has to say it twice, and nothing here decides what actually
          happens in the moment. That's still entirely up to you and your partner, every time.
        </p>
      </Card>

      <p class="fine centre">
        {category.label} &middot; {categoryIndex + 1} of {PREFERENCE_CATEGORIES.length}
      </p>

      <div class="stack">
        {items.map((item) => (
          <Card key={item.id} tone="plain">
            <b>{item.label}</b>
            {item.hint && <span class="fine">{item.hint}</span>}
            <div class="pref-row">
              {VALUE_LABELS.map((v) => (
                <button
                  key={v.id}
                  class={`pref-pill ${answered.get(item.id) === v.id ? 'is-selected' : ''}`}
                  onClick={() => recordIntimacyPreference(item.id, v.id)}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <Button
        full
        onClick={() => (isLast ? onDone() : setCategoryIndex((i) => i + 1))}
      >
        {isLast ? 'Done for now' : 'Next category'}
      </Button>
      {categoryIndex > 0 && (
        <Button variant="quiet" full onClick={() => setCategoryIndex((i) => i - 1)}>
          Back
        </Button>
      )}
      <Button variant="quiet" full onClick={onDone}>
        Stop here — I'll finish this later
      </Button>

      {lastReward && (
        <RewardBurst coins={lastReward.coins} gems={lastReward.gems} onDone={clearLastReward} />
      )}
    </Screen>
  );
}
