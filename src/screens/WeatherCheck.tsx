import { useState } from 'preact/hooks';
import { Art, Button, Card, Screen, Tile } from '../components/ui';
import { GUIDES_BY_ID } from '../content/guides';
import { UNDERNEATH_TAGS } from '../content/needs';
import { WEATHER_BY_ID, WEATHER_OPTIONS } from '../game/weather';
import type { WeatherId } from '../db/types';
import { logWeather, useApp } from '../state/store';
import type { GlyphName } from '../icons/Glyph';

/**
 * Two questions: what the weather is, and what is underneath it. The second is optional
 * and explicitly a guess. Neither is a clinical measure and the copy says so.
 */
export function WeatherCheck({ onDone, onBack }: { onDone: () => void; onBack: () => void }) {
  const { profile, settings } = useApp();
  const [weather, setWeather] = useState<WeatherId | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [phase, setPhase] = useState<'weather' | 'underneath'>('weather');

  if (!profile || !settings) return null;
  const guide = GUIDES_BY_ID[profile.guideId];

  const visibleTags = UNDERNEATH_TAGS.filter((t) => !t.partnerRelated || settings.partnerContentEnabled);

  function toggle(id: string) {
    setTags((t) => (t.includes(id) ? t.filter((x) => x !== id) : [...t, id]));
  }

  async function save() {
    if (!weather) return;
    await logWeather(weather, tags, note.trim() || undefined);
    onDone();
  }

  return (
    <Screen onBack={onBack} title={phase === 'weather' ? 'Right now' : 'Underneath'}>
      {phase === 'weather' ? (
        <>
          <h2 class="prompt">How’s your heart right now?</h2>
          <Art
            id={`${guide.artId}-listening`}
            alt={`${guide.name} listening`}
            width={180}
            height={180}
            className="centre-art"
          />
          <div class="weather-row">
            {WEATHER_OPTIONS.map((o) => (
              <button
                key={o.id}
                class={`weather-pick ${weather === o.id ? 'is-selected' : ''}`}
                onClick={() => setWeather(o.id)}
                aria-pressed={weather === o.id ? 'true' : 'false'}
              >
                <Art id={`weather-${o.id}`} alt={o.label} width={56} height={56} />
                <span>{o.label}</span>
              </button>
            ))}
          </div>

          {weather && (
            <Card tone="soft">
              <p>{WEATHER_BY_ID[weather].reply}</p>
            </Card>
          )}

          <Button full disabled={!weather} onClick={() => setPhase('underneath')}>
            Next
          </Button>
          <p class="fine centre">This isn’t a test or a score. It’s just a note of the day.</p>
        </>
      ) : (
        <>
          <h2 class="prompt">What’s underneath it?</h2>
          <p class="fine centre">Just a guess is fine. Skip it if nothing fits.</p>
          <div class="tile-grid">
            {visibleTags.map((t) => (
              <Tile
                key={t.id}
                label={t.label}
                glyph={t.glyph as GlyphName}
                tone={t.tone}
                selected={tags.includes(t.id)}
                onClick={() => toggle(t.id)}
              />
            ))}
          </div>

          <label class="field">
            <span>Anything you want to put down (optional)</span>
            <textarea
              rows={3}
              value={note}
              onInput={(e) => setNote((e.target as HTMLTextAreaElement).value)}
              placeholder="Nobody reads this but you."
            />
          </label>

          <Button full glyph="check" onClick={save}>
            That’s it
          </Button>
          <Button variant="quiet" full onClick={save}>
            Skip this part
          </Button>
        </>
      )}
    </Screen>
  );
}
