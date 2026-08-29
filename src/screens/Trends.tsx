import { useEffect, useState } from 'preact/hooks';
import { Card, Screen } from '../components/ui';
import {
  checkInFrequencySummary,
  connectionCorrelationNote,
  dailyActivity,
  eventCountSince,
  weeklyBuckets,
  type DayActivity,
  type WeekBucket,
} from '../game/trends';
import { watchForFrequency } from '../game/watchForTrend';
import { WATCH_FOR_ITEMS } from '../content/watchFor';
import { logEvent, useApp } from '../state/store';
import { formatDayLabel } from '../util/date';

type Range = 7 | 30 | 90;
const RANGES: { id: Range; label: string; weeks: number }[] = [
  { id: 7, label: '7 days', weeks: 1 },
  { id: 30, label: '30 days', weeks: 4 },
  { id: 90, label: '3 months', weeks: 13 },
];

/**
 * Local trends only, computed on the fly from tables that already exist. Nothing here
 * is stored, nothing is sent anywhere, and every correlation is phrased as exactly
 * that — a pattern in her own numbers, never a claim about what caused what. Colour
 * is never used to mean "good" or "bad" anywhere on this screen — only "logged" or
 * "not logged", and frequency.
 */
export function Trends({ onDone }: { onDone: () => void }) {
  const { weather, attempts, localEvents, watchForCheckIns } = useApp();
  const [range, setRange] = useState<Range>(30);

  useEffect(() => {
    void logEvent('trends-viewed');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const weeks = RANGES.find((r) => r.id === range)!.weeks;
  const buckets = weeklyBuckets(weeks, weather, attempts, localEvents);
  const note = connectionCorrelationNote(buckets);
  const frequency = checkInFrequencySummary(weather, range);
  const conflictResetCount = eventCountSince(localEvents, 'communication-conflict-reset', range);
  const helpMeSayCount = eventCountSince(localEvents, 'communication-help-me-say-this', range);
  const repairCount = eventCountSince(localEvents, 'communication-repair-attempt-used', range);
  const calendarDays = dailyActivity(weather, attempts, Math.min(range, 56));
  const watchForFreq = watchForFrequency(watchForCheckIns, range);

  return (
    <Screen title="Trends" onBack={onDone}>
      <div class="row">
        {RANGES.map((r) => (
          <button
            key={r.id}
            class={`pref-pill ${range === r.id ? 'is-selected' : ''}`}
            onClick={() => setRange(r.id)}
          >
            {r.label}
          </button>
        ))}
      </div>

      <Card tone="soft">
        <p>{frequency}</p>
      </Card>

      <Card>
        <h2 class="h-sm">Showing up, day by day</h2>
        <p class="fine">Deeper violet just means more happened that day — never "better" or "worse".</p>
        <CalendarHeatmap days={calendarDays} />
      </Card>

      <Card>
        <h2 class="h-sm">Weather, by week</h2>
        <WeatherBars buckets={buckets} />
        <p class="fine">Weeks with no check-ins are simply left blank — a gap is not a low point.</p>
      </Card>

      {note && (
        <Card tone="warm">
          <h2 class="h-sm">A pattern worth noticing</h2>
          <p>{note}</p>
        </Card>
      )}

      {watchForFreq.length > 0 && (
        <Card tone="soft">
          <h2 class="h-sm">Watch For, over time</h2>
          <p class="fine">
            How often each pattern has come up in check-ins over the last {range} days. Nothing here is a
            score — it's just what you've told the app about your own side of things.
          </p>
          <div class="stack">
            {WATCH_FOR_ITEMS.map((item) => {
              const f = watchForFreq.find((x) => x.patternId === item.id);
              if (!f) return null;
              return (
                <div key={item.id} class="row row--between">
                  <span class="fine">{item.label}</span>
                  <span class="fine">
                    noticed in {Math.round(f.concernRatio * f.checkIns)} of {f.checkIns}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      <Card tone="soft">
        <h2 class="h-sm">Communication tools</h2>
        <p class="fine">You checked in {helpMeSayCount} time{helpMeSayCount === 1 ? '' : 's'} with Help Me Say This.</p>
        <p class="fine">Conflict Reset opened {conflictResetCount} time{conflictResetCount === 1 ? '' : 's'}.</p>
        <p class="fine">Repair Attempts looked at {repairCount} time{repairCount === 1 ? '' : 's'}.</p>
        <p class="fine">No target number is right here — this is just what happened.</p>
      </Card>
    </Screen>
  );
}

/** A GitHub-contributions-style calendar. Colour intensity is presence and amount
 *  only — there is deliberately no red, no "declining" gradient, nothing that reads
 *  as a warning. A blank day is just a blank day. */
function CalendarHeatmap({ days }: { days: DayActivity[] }) {
  const max = Math.max(1, ...days.map((d) => d.count));

  return (
    <div class="calendar-heatmap" role="img" aria-label={`${days.filter((d) => d.count > 0).length} days logged out of ${days.length}`}>
      {days.map((d) => {
        const intensity = d.count === 0 ? 0 : Math.min(1, d.count / max);
        return (
          <div
            key={d.day}
            class="calendar-heatmap__cell"
            style={{ opacity: d.count === 0 ? 1 : 0.25 + intensity * 0.75 }}
            data-empty={d.count === 0 ? 'true' : undefined}
            title={`${formatDayLabel(d.day)}: ${d.count} logged`}
          />
        );
      })}
    </div>
  );
}

/** A hand-rolled bar chart, matching the constellation-drawing pattern used elsewhere
 *  in the app rather than adding a charting dependency for a handful of bars. */
function WeatherBars({ buckets }: { buckets: WeekBucket[] }) {
  const w = 100;
  const h = 40;
  const barWidth = w / buckets.length;
  const max = 5; // top of the informal weather scale

  return (
    <svg class="trend-bars" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" role="img" aria-label="Weekly weather trend">
      {buckets.map((b, i) => {
        if (b.avgWeather === null) return null;
        const barH = (b.avgWeather / max) * h;
        return (
          <rect
            key={b.weekStart}
            x={i * barWidth + barWidth * 0.15}
            y={h - barH}
            width={barWidth * 0.7}
            height={barH}
            rx={1}
          />
        );
      })}
    </svg>
  );
}
