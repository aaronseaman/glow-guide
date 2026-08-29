import { useEffect, useRef, useState } from 'preact/hooks';
import { Art, Button, Card, RewardBurst } from '../components/ui';
import { GUIDES_BY_ID } from '../content/guides';
import { windowsForMonths, type ChildWindow } from '../content/childTimeline';
import { WATCH_FOR_ITEMS, type WatchForItem } from '../content/watchFor';
import type { ChildActivity } from '../content/developmentActivities';
import { pickLeastRecentlyShown, suggestChildActivities } from '../game/childSuggest';
import { gentlePatternNote } from '../game/watchForTrend';
import type { WatchForValue } from '../db/types';
import { monthsSince, toDayKey } from '../util/date';
import {
  clearLastReward,
  recordChildActivity,
  recordShownTip,
  recordWatchForCheckIn,
  useApp,
} from '../state/store';

const PHASES = [
  { label: 'In', seconds: 4 },
  { label: 'Hold', seconds: 2 },
  { label: 'Out', seconds: 6 },
] as const;

/**
 * Breathe. The one screen deliberately kept below the tab bar's five entries doubles
 * as home for everything that doesn't need daily surfacing: the breathing exercise
 * (its original purpose), plus three compact entry points — Sexy Time, a "Growing"
 * child-age note, and the "Watch For" check-in — added here instead of new tabs so
 * the bar stays at five items on a 375px screen.
 */
export function Breathe({ onSexyTime }: { onSexyTime: () => void }) {
  const { profile, settings, lastReward } = useApp();
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState(0);
  const [round, setRound] = useState(0);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    const ms = PHASES[phase].seconds * 1000;
    timer.current = window.setTimeout(() => {
      const next = (phase + 1) % PHASES.length;
      setPhase(next);
      if (next === 0) {
        setRound((r) => {
          if (r + 1 >= 5) {
            setRunning(false);
            return 0;
          }
          return r + 1;
        });
      }
    }, ms);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [running, phase]);

  if (!profile || !settings) return null;
  const guide = GUIDES_BY_ID[profile.guideId];

  const youngest = [...profile.children].sort((a, b) => b.birthday.localeCompare(a.birthday))[0];
  const childMonths = youngest ? monthsSince(youngest.birthday, toDayKey()) : null;
  const currentWindows = childMonths === null ? [] : windowsForMonths(childMonths);

  return (
    <div class="breathe">
      <Card tone="soft">
        <h2 class="h-sm">Three soft breaths</h2>
        <p class="fine">In for four, hold for two, out for six. Five rounds, then it stops on its own.</p>
      </Card>

      <div class={`breath-ring ${running ? `is-${PHASES[phase].label.toLowerCase()}` : ''}`}>
        <Art id={`${guide.artId}-breathing`} alt={`${guide.name} breathing with you`} width={180} height={180} />
      </div>

      <p class="breath-label">{running ? PHASES[phase].label : 'Ready when you are'}</p>
      {running && <p class="fine centre">Round {round + 1} of 5</p>}

      <Button full onClick={() => setRunning((r) => !r)}>
        {running ? 'Stop' : 'Start'}
      </Button>

      {settings.mojoEnabled && (
        <Card tone="warm">
          <h2 class="h-sm">Sexy Time</h2>
          <p class="fine">
            Shuffle through things worth trying, filtered by what you've already said yes, no or curious to.
          </p>
          <Button full onClick={onSexyTime}>
            Open Sexy Time
          </Button>
        </Card>
      )}

      {youngest && childMonths !== null && (
        <GrowingCard childId={youngest.id} childName={youngest.name} months={childMonths} windows={currentWindows} />
      )}

      <WatchForCheckIn />

      {lastReward && <RewardBurst coins={lastReward.coins} gems={lastReward.gems} onDone={clearLastReward} />}
    </div>
  );
}

/** An age-matched activity to try with the child, plus the passive "what you may
 *  notice" note. Marking one done pays the same small participation reward as any
 *  other quest — nothing about a child's development is ever scored or compared. */
function GrowingCard({
  childId,
  childName,
  months,
  windows,
}: {
  childId: string;
  childName: string;
  months: number;
  windows: ChildWindow[];
}) {
  const { completedActivities, shownDevelopmentTips } = useApp();
  const [activity, setActivity] = useState<ChildActivity | null>(null);
  const [done, setDone] = useState(false);
  const [note, setNote] = useState<ChildWindow | null>(null);

  useEffect(() => {
    const [next] = suggestChildActivities({ months, completed: completedActivities, childId, count: 1 });
    setActivity(next ?? null);
    setDone(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [months, childId]);

  useEffect(() => {
    const picked = pickLeastRecentlyShown(windows, shownDevelopmentTips);
    setNote(picked);
    if (picked) void recordShownTip(picked.id);
    // Deliberately keyed on the window ids, not the array reference — `windows` is
    // recomputed fresh every render, so a reference-based effect would re-fire (and
    // re-log a "shown" event) on every single render instead of only when the
    // actual set of eligible windows changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [windows.map((w) => w.id).join(',')]);

  return (
    <Card tone="soft">
      <h2 class="h-sm">Growing</h2>
      {note && (
        <p class="fine">
          {childName}, around now: <b>{note.title}</b> — {note.note}
        </p>
      )}

      {activity && (
        <div class="growing-activity">
          <b>{activity.title}</b>
          <span class="fine">{activity.instructions}</span>
          {activity.materials.length > 0 && (
            <span class="fine">Needs: {activity.materials.join(', ')}</span>
          )}
          {activity.safetyNote && <span class="fine">{activity.safetyNote}</span>}
          {done ? (
            <span class="fine">Marked done — thank you.</span>
          ) : (
            <Button
              full
              glyph="check"
              onClick={async () => {
                setDone(true);
                await recordChildActivity(activity.id, childId);
              }}
            >
              We tried this
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}

type CheckInPhase = 'idle' | number | 'done';

/**
 * "Have you noticed...?" — a real check-in now, not a passive browse. Nothing is
 * shown unconditionally: a clean run of "no" answers gets one warm line and nothing
 * else, and the "try instead" tip for a pattern only appears if that pattern was
 * actually flagged. Every answer pays the same small reward regardless of what's
 * answered — there is no reward incentive anywhere in this flow to say "no" instead
 * of the truth.
 */
function WatchForCheckIn() {
  const { watchForCheckIns } = useApp();
  const [phase, setPhase] = useState<CheckInPhase>('idle');
  const [flagged, setFlagged] = useState<WatchForItem[]>([]);

  const note = gentlePatternNote(watchForCheckIns);

  async function answer(item: WatchForItem, value: WatchForValue) {
    await recordWatchForCheckIn(item.id, value);
    if (value !== 'no') setFlagged((f) => [...f, item]);
    const idx = typeof phase === 'number' ? phase : 0;
    if (idx + 1 >= WATCH_FOR_ITEMS.length) {
      setPhase('done');
    } else {
      setPhase(idx + 1);
    }
  }

  if (phase === 'idle') {
    return (
      <Card>
        <h2 class="h-sm">Watch For</h2>
        <p class="fine">
          A quick, honest check-in — four short questions about your own side of things. Nothing here
          assumes anything is wrong.
        </p>
        {note && <p class="fine">{note}</p>}
        <Button
          full
          onClick={() => {
            setFlagged([]);
            setPhase(0);
          }}
        >
          Check in
        </Button>
      </Card>
    );
  }

  if (phase === 'done') {
    return (
      <Card tone={flagged.length ? 'soft' : 'warm'}>
        <h2 class="h-sm">Watch For</h2>
        {flagged.length === 0 ? (
          <p>Nothing jumping out today. Good.</p>
        ) : (
          <div class="stack">
            <p class="fine">A couple of things worth a gentle look:</p>
            {flagged.map((item) => (
              <div key={item.id} class="watch-for-try">
                <span class="fine">Try instead</span>
                <p>{item.example}</p>
              </div>
            ))}
          </div>
        )}
        <Button variant="quiet" full onClick={() => setPhase('idle')}>
          Done
        </Button>
      </Card>
    );
  }

  const item = WATCH_FOR_ITEMS[phase];
  return (
    <Card>
      <div class="row row--between">
        <h2 class="h-sm">Watch For</h2>
        <span class="fine">
          {phase + 1} / {WATCH_FOR_ITEMS.length}
        </span>
      </div>
      <p class="prompt">{item.noticedPrompt}</p>
      <div class="stack">
        <Button variant="secondary" full onClick={() => answer(item, 'no')}>
          No, not really
        </Button>
        <Button variant="secondary" full onClick={() => answer(item, 'a-little')}>
          A little
        </Button>
        <Button variant="quiet" full onClick={() => answer(item, 'yes')}>
          Yes, lately
        </Button>
      </div>
    </Card>
  );
}
