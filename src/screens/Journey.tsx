import { Art, Button, Card } from '../components/ui';
import { Glyph } from '../icons/Glyph';
import { MILESTONES } from '../content/milestones';
import { CHILD_TIMELINE, windowsForMonths } from '../content/childTimeline';
import { phaseForStage } from '../content/motherTimeline';
import { constellation } from '../game/progress';
import { currentStage, dismissInsight, useApp } from '../state/store';
import { monthsSince, toDayKey } from '../util/date';

/** The record of what she has done. No streaks, no percentages, no comparison. */
export function Journey({
  onTrends,
  onHelpMeSayThis,
  onConflictReset,
  onRepairAttempts,
  onGuessGame,
  onCloseUp,
}: {
  onTrends: () => void;
  onHelpMeSayThis: () => void;
  onConflictReset: () => void;
  onRepairAttempts: () => void;
  onGuessGame: () => void;
  onCloseUp: () => void;
}) {
  const { wallet, unlocks, insights, memories, profile } = useApp();
  if (!wallet || !profile) return null;

  const earned = new Set(unlocks.map((u) => u.id));
  const stage = currentStage();
  const phase = phaseForStage(stage);
  const stars = constellation(Math.min(wallet.stars, 400));
  const liveInsights = insights.filter((i) => !i.dismissed);

  const youngest = [...profile.children].sort((a, b) => b.birthday.localeCompare(a.birthday))[0];
  const months = youngest ? monthsSince(youngest.birthday, toDayKey()) : null;
  const windows = months === null ? [] : windowsForMonths(months);

  return (
    <div class="journey">
      <Card tone="deep">
        <h2 class="h-sm h-sm--on-deep">Your constellation</h2>
        <svg class="constellation" viewBox="0 0 100 70" aria-label={`${wallet.stars} check-ins`}>
          {stars.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y * 0.7} r={p.r * 0.5} />
          ))}
        </svg>
        <p class="fine fine--on-deep">
          {wallet.stars} {wallet.stars === 1 ? 'star' : 'stars'}. One for every time you showed up, in any
          order, with any gaps. None of them can be taken away.
        </p>
      </Card>

      {phase && (
        <Card tone="soft">
          <h2 class="h-sm">Where you are</h2>
          <p><b>{phase.label}</b></p>
          <p class="fine">{phase.note}</p>
        </Card>
      )}

      {liveInsights.length > 0 && (
        <Card tone="warm">
          <h2 class="h-sm">What helps you</h2>
          {liveInsights.map((i) => (
            <div key={i.id} class="insight">
              <p>{i.text}</p>
              <button class="link-btn" onClick={() => i.id && dismissInsight(i.id)}>
                That’s not right
              </button>
            </div>
          ))}
        </Card>
      )}

      <Card>
        <h2 class="h-sm">Trends</h2>
        <p class="fine">How things have moved over the last week, month, or three — in your own numbers.</p>
        <Button variant="secondary" full onClick={onTrends}>
          See trends
        </Button>
      </Card>

      <Card>
        <h2 class="h-sm">Tools</h2>
        <p class="fine">For the moment you need them, not before.</p>
        <div class="stack">
          <Button variant="secondary" full onClick={onHelpMeSayThis}>
            Help me say this
          </Button>
          <Button variant="secondary" full onClick={onConflictReset}>
            Conflict reset
          </Button>
          <Button variant="secondary" full onClick={onRepairAttempts}>
            Repair attempts
          </Button>
        </div>
      </Card>

      <Card tone="warm">
        <h2 class="h-sm">Play</h2>
        <p class="fine">A quick back-and-forth to see how well you know each other.</p>
        <Button full onClick={onGuessGame}>
          Do you know me?
        </Button>
        <p class="fine">Or go slower and deeper — three sets of questions, out loud, together.</p>
        <Button full variant="secondary" onClick={onCloseUp}>
          36 questions
        </Button>
      </Card>

      <Card>
        <h2 class="h-sm">Milestones</h2>
        <ul class="milestones">
          {MILESTONES.map((m) => (
            <li key={m.id} class={earned.has(m.id) ? 'is-earned' : ''}>
              <span class="milestones__mark">
                <Glyph name={earned.has(m.id) ? 'check' : 'star'} size={16} />
              </span>
              <span>
                <b>{m.title}</b>
                <span class="fine">{earned.has(m.id) ? m.body : 'Not yet.'}</span>
              </span>
            </li>
          ))}
        </ul>
      </Card>

      {windows.length > 0 && youngest && (
        <Card tone="soft">
          <h2 class="h-sm">Around now, for {youngest.name}</h2>
          <ul class="windows">
            {windows.map((w) => (
              <li key={w.id}>
                <b>{w.title}</b>
                <span class="fine">{w.note}</span>
              </li>
            ))}
          </ul>
          <p class="fine">
            These windows are wide on purpose. Being outside one is common and is not a reflection of you.
            Ranges here are drawn from {CHILD_TIMELINE.length} typical developmental windows, not a checklist.
          </p>
        </Card>
      )}

      <Card>
        <h2 class="h-sm">Memory book</h2>
        {memories.length === 0 ? (
          <p class="fine">Nothing in here yet. It fills itself as you go.</p>
        ) : (
          <ul class="memory-list">
            {memories.map((m) => (
              <li key={m.id}>
                {m.artId && <Art id={m.artId} alt="" width={48} height={48} />}
                <span>
                  <b>{m.title}</b>
                  {m.body && <span class="fine">{m.body}</span>}
                  <span class="fine">{m.day}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
