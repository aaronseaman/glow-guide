import { useEffect, useMemo, useState } from 'preact/hooks';
import { Art, Button, Card, RewardBurst, Screen } from '../components/ui';
import { Glyph } from '../icons/Glyph';
import { GUIDES_BY_ID } from '../content/guides';
import { INTIMACY_ACTIVITIES } from '../content/intimacyActivities';
import { WOULD_YOU_RATHER } from '../content/wouldYouRather';
import { DESIRE_CARDS } from '../content/desireCards';
import { CONNECTION_CHALLENGES } from '../content/connectionChallenges';
import type { Quest } from '../content/quests';
import type { Helpfulness } from '../db/types';
import { energyCeilingFor } from '../game/weather';
import { suggestQuests } from '../game/suggest';
import {
  clearLastReward,
  completeSexySubgame,
  currentStage,
  intimacyExcludedItems,
  intimacyInterestedItems,
  owns,
  recordAttempt,
  recordReflection,
  todayWeather,
  unlockQuest,
  useApp,
} from '../state/store';

type Phase = 'shuffle' | 'doing' | 'reflect' | 'closed';
type Mode = 'shuffle' | 'wyr' | 'desire' | 'challenges';

const MODE_TABS: { id: Mode; label: string }[] = [
  { id: 'shuffle', label: 'Shuffle' },
  { id: 'wyr', label: 'Would You Rather' },
  { id: 'desire', label: 'Desire Cards' },
  { id: 'challenges', label: 'Challenges' },
];

/**
 * The Sexy Time hub. Shuffles through activities the way a "would you rather" or
 * desire-card deck does: one at a time, skip freely, no pressure to land on anything.
 * Everything shown here has already passed the preference checklist's hard "no"
 * filter — a category she's excluded never appears, silently, with no explanation
 * needed each time.
 */
export function SexyTime({ onExit, onPreferences }: { onExit: () => void; onPreferences: () => void }) {
  const { profile, settings, attempts, unlocks, lastReward } = useApp();
  const [phase, setPhase] = useState<Phase>('shuffle');
  const [mode, setMode] = useState<Mode>('shuffle');
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const [current, setCurrent] = useState<Quest | null>(null);
  const [attemptId, setAttemptId] = useState<number | null>(null);
  const [closingLine, setClosingLine] = useState('');
  const owned = useMemo(() => new Set(unlocks.map((u) => u.id)), [unlocks]);

  const stage = currentStage();
  const weather = todayWeather();
  const excludedItems = intimacyExcludedItems();
  const interestedItems = intimacyInterestedItems();

  function draw() {
    if (!profile || !settings) return;
    const [next] = suggestQuests({
      needId: 'us',
      stage,
      energyCeiling: energyCeilingFor(weather),
      hasPartner: Boolean(profile.partner),
      partnerContentEnabled: settings.partnerContentEnabled,
      mojoEnabled: true,
      minutesAvailable: null,
      attempts,
      count: 1,
      exclude: seen,
      excludedItems,
      interestedItems,
      owned,
    });
    if (!next) {
      setCurrent(null);
      return;
    }
    setCurrent(next);
    setSeen((prev) => new Set([...prev, next.id]));
  }

  // Every hook above this line runs on every render, unconditionally, before either
  // early return below — the ordering the Rules of Hooks require.
  useEffect(() => {
    if (phase === 'shuffle' && current === null && seen.size === 0) draw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!profile || !settings) return null;
  const guide = GUIDES_BY_ID[profile.guideId];

  if (!settings.mojoEnabled) {
    return (
      <Screen onBack={onExit} title="Sexy Time">
        <Card tone="soft">
          <p>This section is switched off right now. Turn it on in More &rarr; Mojo to use it.</p>
        </Card>
      </Screen>
    );
  }

  const lockedActivities = INTIMACY_ACTIVITIES.filter((q) => q.unlockCost && !owns(q.id));

  async function tryIt() {
    if (!current) return;
    setPhase('doing');
  }

  async function finishTry(outcome: 'completed' | 'skipped') {
    if (!current) return;
    const id = await recordAttempt({ questId: current.id, needId: 'us', outcome, minutesOffered: null });
    if (outcome === 'completed') {
      setAttemptId(id);
      setPhase('reflect');
    } else {
      setClosingLine('Skipped, no explanation needed.');
      setPhase('closed');
    }
  }

  async function reflect(h: Helpfulness) {
    if (attemptId !== null) await recordReflection(attemptId, h);
    setClosingLine(h === 'worse' ? 'Noted — that one won\u2019t come up again.' : 'Good to know.');
    setPhase('closed');
  }

  if (phase === 'doing' && current) {
    return (
      <Screen onBack={() => setPhase('shuffle')} title={`${current.minutes} min`}>
        <Card tone="warm">
          <h2 class="prompt">{current.title}</h2>
          <p>{current.description}</p>
        </Card>
        <Button full variant="affirm" glyph="check" onClick={() => finishTry('completed')}>
          We did that
        </Button>
        <Button variant="quiet" full onClick={() => finishTry('skipped')}>
          Not this time
        </Button>
      </Screen>
    );
  }

  if (phase === 'reflect') {
    return (
      <Screen title="One question">
        <h2 class="prompt">Worth doing again?</h2>
        <div class="stack">
          <Button variant="secondary" full onClick={() => reflect('yes')}>Yes</Button>
          <Button variant="secondary" full onClick={() => reflect('a-little')}>Sort of</Button>
          <Button variant="secondary" full onClick={() => reflect('not-really')}>Not really</Button>
          <Button variant="quiet" full onClick={() => reflect('worse')}>Not for us</Button>
        </div>
      </Screen>
    );
  }

  if (phase === 'closed') {
    return (
      <Screen title="Noted">
        <div class="closed">
          <Art id={`${guide.artId}-proud`} alt={`${guide.name} pleased`} width={160} height={160} />
          <h2 class="prompt">{closingLine}</h2>
        </div>
        <Button
          full
          onClick={() => {
            setPhase('shuffle');
            setCurrent(null);
            draw();
          }}
        >
          Shuffle again
        </Button>
        <Button variant="quiet" full onClick={onExit}>
          Done for now
        </Button>
        {lastReward && <RewardBurst coins={lastReward.coins} gems={lastReward.gems} onDone={clearLastReward} />}
      </Screen>
    );
  }

  if (mode === 'wyr') {
    return <WouldYouRatherGame guideArtId={guide.artId} onExit={() => setMode('shuffle')} />;
  }
  if (mode === 'desire') {
    return <DesireCardsGame guideArtId={guide.artId} onExit={() => setMode('shuffle')} />;
  }
  if (mode === 'challenges') {
    return <ChallengesGame guideArtId={guide.artId} onExit={() => setMode('shuffle')} />;
  }

  return (
    <Screen onBack={onExit} title="Sexy Time">
      <div class="row sexy-mode-tabs">
        {MODE_TABS.map((t) => (
          <button
            key={t.id}
            class={`pref-pill ${mode === t.id ? 'is-selected' : ''}`}
            onClick={() => setMode(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <Card tone="soft">
        <p class="fine">
          Only shows things you haven't ruled out.{' '}
          <button class="link-btn" onClick={onPreferences}>
            Edit likes & no-thank-yous
          </button>
        </p>
      </Card>

      {current ? (
        <Card tone="plain">
          <div class="quest">
            <div class="quest__time">
              <Glyph name="clock" size={15} />
              {current.minutes} min
            </div>
            <h3>{current.title}</h3>
            <p>{current.description}</p>
            <Button full glyph="check" onClick={tryIt}>
              Let's try this
            </Button>
          </div>
        </Card>
      ) : (
        <Card tone="soft">
          <p>Nothing left to shuffle to right now — check back after a preference or two changes.</p>
        </Card>
      )}

      <Button variant="secondary" full glyph="refresh" onClick={draw}>
        Shuffle
      </Button>

      {lockedActivities.length > 0 && (
        <Card>
          <h2 class="h-sm">Unlock with coins</h2>
          <p class="fine">Extra activities, opened once with coins you've already earned. Never with real money.</p>
          <div class="stack">
            {lockedActivities.map((q) => (
              <div key={q.id} class="locked-activity">
                <div>
                  <b>{q.title}</b>
                  <span class="fine">
                    {q.unlockCost?.coins ? `${q.unlockCost.coins} coins` : ''}
                    {q.unlockCost?.coins && q.unlockCost?.gems ? ' + ' : ''}
                    {q.unlockCost?.gems ? `${q.unlockCost.gems} gems` : ''}
                  </span>
                </div>
                <Button
                  variant="quiet"
                  onClick={async () => {
                    if (!q.unlockCost) return;
                    await unlockQuest(q.id, q.unlockCost);
                  }}
                >
                  Unlock
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )}

      {lastReward && <RewardBurst coins={lastReward.coins} gems={lastReward.gems} onDone={clearLastReward} />}
    </Screen>
  );
}

const ROUND_LENGTH = 6;

/** Would You Rather. Tap a side, or "We agree" / "Skip" — nothing is graded, nothing
 *  is stored beyond the fact that a round happened. */
function WouldYouRatherGame({ guideArtId, onExit }: { guideArtId: string; onExit: () => void }) {
  const { lastReward } = useApp();
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);
  const pair = WOULD_YOU_RATHER[index % WOULD_YOU_RATHER.length];

  async function next() {
    if (index + 1 >= ROUND_LENGTH) {
      await completeSexySubgame('sexy-would-you-rather');
      setDone(true);
    } else {
      setIndex((i) => i + 1);
    }
  }

  if (done) {
    return (
      <Screen title="That's the round" onBack={onExit}>
        <Card tone="warm">
          <Art id={`${guideArtId}-proud`} alt="" width={140} height={140} className="centre-art" />
          <h2 class="prompt">Good round.</h2>
        </Card>
        <Button full onClick={onExit}>Back to Sexy Time</Button>
        {lastReward && <RewardBurst coins={lastReward.coins} gems={lastReward.gems} onDone={clearLastReward} />}
      </Screen>
    );
  }

  return (
    <Screen title={`Would you rather \u2014 ${index + 1} of ${ROUND_LENGTH}`} onBack={onExit}>
      <div class="wyr-pair">
        <button class="wyr-option" onClick={next}>{pair.optionA}</button>
        <span class="fine centre">or</span>
        <button class="wyr-option" onClick={next}>{pair.optionB}</button>
      </div>
      <Button variant="quiet" full onClick={next}>We agree either way</Button>
    </Screen>
  );
}

/** Desire Cards. One prompt at a time, read aloud, nothing saved. */
function DesireCardsGame({ guideArtId, onExit }: { guideArtId: string; onExit: () => void }) {
  const { lastReward } = useApp();
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);
  const card = DESIRE_CARDS[index % DESIRE_CARDS.length];
  const roundLength = Math.min(ROUND_LENGTH, DESIRE_CARDS.length);

  async function next() {
    if (index + 1 >= roundLength) {
      await completeSexySubgame('sexy-desire-cards');
      setDone(true);
    } else {
      setIndex((i) => i + 1);
    }
  }

  if (done) {
    return (
      <Screen title="That's the deck" onBack={onExit}>
        <Card tone="warm">
          <Art id={`${guideArtId}-proud`} alt="" width={140} height={140} className="centre-art" />
          <h2 class="prompt">Whatever came up, it stays between you two.</h2>
        </Card>
        <Button full onClick={onExit}>Back to Sexy Time</Button>
        {lastReward && <RewardBurst coins={lastReward.coins} gems={lastReward.gems} onDone={clearLastReward} />}
      </Screen>
    );
  }

  return (
    <Screen title={`Desire card ${index + 1} of ${roundLength}`} onBack={onExit}>
      <Card tone="warm">
        <h2 class="prompt">{card.text}</h2>
      </Card>
      <Button full onClick={next}>Next card</Button>
    </Screen>
  );
}

/** Connection Challenges. Not every one is sexual, on purpose — connection itself
 *  is treated as worth its own category. */
function ChallengesGame({ guideArtId, onExit }: { guideArtId: string; onExit: () => void }) {
  const { lastReward } = useApp();
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);
  const roundLength = Math.min(ROUND_LENGTH, CONNECTION_CHALLENGES.length);
  const challenge = CONNECTION_CHALLENGES[index % CONNECTION_CHALLENGES.length];

  async function next() {
    if (index + 1 >= roundLength) {
      await completeSexySubgame('sexy-challenges');
      setDone(true);
    } else {
      setIndex((i) => i + 1);
    }
  }

  if (done) {
    return (
      <Screen title="That's the set" onBack={onExit}>
        <Card tone="warm">
          <Art id={`${guideArtId}-proud`} alt="" width={140} height={140} className="centre-art" />
          <h2 class="prompt">Nicely done.</h2>
        </Card>
        <Button full onClick={onExit}>Back to Sexy Time</Button>
        {lastReward && <RewardBurst coins={lastReward.coins} gems={lastReward.gems} onDone={clearLastReward} />}
      </Screen>
    );
  }

  return (
    <Screen title={`Challenge ${index + 1} of ${roundLength}`} onBack={onExit}>
      <Card tone="warm">
        <h2 class="prompt">{challenge.text}</h2>
      </Card>
      <Button full glyph="check" onClick={next}>Did it, or skipping — next</Button>
    </Screen>
  );
}
