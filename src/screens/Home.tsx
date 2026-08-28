import { Art, Button, Card, GuideBubble, Purse } from '../components/ui';
import { Glyph } from '../icons/Glyph';
import { GUIDES_BY_ID, say } from '../content/guides';
import { WEATHER_BY_ID } from '../game/weather';
import { constellation } from '../game/progress';
import { useApp, todayWeather } from '../state/store';
import { partOfDay, recentDays, toDayKey } from '../util/date';

export function Home({ onTend, onWeather }: { onTend: () => void; onWeather: () => void }) {
  const { profile, wallet, weather, attempts, today, insights } = useApp();
  if (!profile || !wallet) return null;

  const guide = GUIDES_BY_ID[profile.guideId];
  const part = partOfDay();
  const greetingKey =
    part === 'morning' ? 'greeting-morning' : part === 'night' ? 'greeting-night' : 'greeting-afternoon';
  const line = say(profile.guideId, greetingKey, new Date().getDate());

  const w = todayWeather();
  const days = recentDays(7);
  const doneToday = attempts.filter((a) => a.day === toDayKey()).length;
  const liveInsight = insights.find((i) => !i.dismissed);

  return (
    <div class="home">
      <div class="home__topbar">
        <Purse coins={wallet.coins} gems={wallet.gems} />
        <span class="home__stars">
          <Glyph name="star" size={15} label="Stars" />
          {wallet.stars}
        </span>
      </div>

      <div class="world">
        <Sky stars={wallet.stars} />
        <Art id={`world-home-${part}`} alt="Your garden" width={480} height={300} className="world__scene" />
        <Art
          id={`${guide.artId}-idle-three-quarter`}
          alt={`${guide.name} in the garden`}
          width={150}
          height={150}
          className="world__guide"
        />
      </div>

      <GuideBubble text={line} artId={guide.artId} name={guide.name} />

      <Card tone="soft">
        <div class="row row--between">
          <div>
            <h2 class="h-sm">Today’s weather</h2>
            <p class="fine">{w ? WEATHER_BY_ID[w].label : 'Not logged yet'}</p>
          </div>
          <Button variant={w ? 'quiet' : 'secondary'} onClick={onWeather}>
            {w ? 'Change it' : 'How’s your heart?'}
          </Button>
        </div>

        <div class="garden-week" aria-label="The last seven days">
          {days.map((d) => {
            const entry = weather.find((x) => x.day === d);
            const did = attempts.some((a) => a.day === d);
            return (
              <div key={d} class={`garden-week__day ${did ? 'is-grown' : ''}`}>
                <Glyph name={entry ? WEATHER_BY_ID[entry.weather].glyph as never : 'leaf'} size={18} />
                <span>{new Date(d).toLocaleDateString(undefined, { weekday: 'narrow' })}</span>
              </div>
            );
          })}
        </div>
        <p class="fine">Gaps are just gaps. Nothing here resets.</p>
      </Card>

      <Button full glyph="sun" onClick={onTend}>
        {doneToday === 0 ? 'Start your morning' : 'Tend something else'}
      </Button>

      {liveInsight && (
        <Card tone="warm">
          <h2 class="h-sm">What helps you</h2>
          <p>{liveInsight.text}</p>
        </Card>
      )}

      {today && today.interactions >= 7 && (
        <Card tone="soft">
          <p>{say(profile.guideId, 'enough-for-today')}</p>
        </Card>
      )}
    </div>
  );
}

/** The constellation: one permanent star per check-in, in a stable spiral. */
function Sky({ stars }: { stars: number }) {
  const points = constellation(Math.min(stars, 400));
  return (
    <svg class="sky" viewBox="0 0 100 60" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y * 0.6} r={p.r * 0.35} class="sky__star" />
      ))}
    </svg>
  );
}
