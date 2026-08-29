import { useState } from 'preact/hooks';
import { Button, Card, RewardBurst, Screen } from '../components/ui';
import { Glyph } from '../icons/Glyph';
import { CLOSENESS_SETS, CLOSENESS_SETS_BY_NUMBER, CLOSENESS_SET_REWARD } from '../content/closenessQuestions';
import { clearLastReward, closenessSetsCompleted, completeClosenessSet, useApp } from '../state/store';

type Phase = 'pick-set' | 'question' | 'finished';

/**
 * Discussion-only, out loud, together. Nothing typed here is ever saved — the app's
 * whole job is holding the next prompt and knowing which sets you've already been
 * through. Three sets, twelve questions each, each set going a little deeper than
 * the last; either of you can stop at any question without finishing the set.
 */
export function CloseUp({ onDone }: { onDone: () => void }) {
  const { lastReward } = useApp();
  const [phase, setPhase] = useState<Phase>('pick-set');
  const [setNumber, setSetNumber] = useState<1 | 2 | 3 | null>(null);
  const [index, setIndex] = useState(0);

  const completed = closenessSetsCompleted();

  function begin(n: 1 | 2 | 3) {
    setSetNumber(n);
    setIndex(0);
    setPhase('question');
  }

  async function finish(n: 1 | 2 | 3) {
    await completeClosenessSet(n);
    setPhase('finished');
  }

  if (phase === 'pick-set') {
    return (
      <Screen title="36 questions" onBack={onDone}>
        <Card tone="soft">
          <p class="fine">
            Three sets, twelve questions each, each one going a little deeper than the last. Read them out
            loud, take turns answering, and stop wherever it stops feeling good — nothing is saved, and
            there's no rule that says a set has to be finished once it's started.
          </p>
        </Card>
        <div class="stack">
          {CLOSENESS_SETS.map((s) => {
            const done = completed.has(s.set);
            const reward = CLOSENESS_SET_REWARD[s.set];
            return (
              <button key={s.set} class="closeness-set-card" onClick={() => begin(s.set)}>
                <div class="closeness-set-card__head">
                  <b>{s.title}</b>
                  {done && <Glyph name="check" size={16} label="Completed before" />}
                </div>
                <span class="fine">{s.blurb}</span>
                <span class="fine">
                  {reward.coins} coins{reward.gems ? ` + ${reward.gems} gems` : ''} for finishing this set
                </span>
              </button>
            );
          })}
        </div>
      </Screen>
    );
  }

  if (phase === 'question' && setNumber) {
    const set = CLOSENESS_SETS_BY_NUMBER[setNumber];
    const q = set.questions[index];
    const isLast = index === set.questions.length - 1;

    return (
      <Screen title={`${set.title} \u2014 ${index + 1} of ${set.questions.length}`} onBack={() => setPhase('pick-set')}>
        <Card tone="warm">
          <h2 class="prompt">{q.text}</h2>
        </Card>
        <div class="stack">
          {!isLast ? (
            <Button full onClick={() => setIndex((i) => i + 1)}>
              Next question
            </Button>
          ) : (
            <Button full glyph="check" onClick={() => finish(setNumber)}>
              That's the set
            </Button>
          )}
          {index > 0 && (
            <Button variant="quiet" full onClick={() => setIndex((i) => i - 1)}>
              Back a question
            </Button>
          )}
          <Button variant="quiet" full onClick={() => setPhase('pick-set')}>
            Stop here for now
          </Button>
        </div>
      </Screen>
    );
  }

  if (phase === 'finished' && setNumber) {
    const nextSet = setNumber < 3 ? ((setNumber + 1) as 1 | 2 | 3) : null;
    return (
      <Screen title="That's the set">
        <Card tone="warm">
          <h2 class="prompt">{CLOSENESS_SETS_BY_NUMBER[setNumber].title}, done.</h2>
          <p class="fine centre">Whatever came up, it stays between you two.</p>
        </Card>
        {nextSet && (
          <Button full onClick={() => begin(nextSet)}>
            Go on to {CLOSENESS_SETS_BY_NUMBER[nextSet].title}
          </Button>
        )}
        <Button variant="quiet" full onClick={() => setPhase('pick-set')}>
          Back to sets
        </Button>
        <Button variant="quiet" full onClick={onDone}>
          Done for now
        </Button>
        {lastReward && <RewardBurst coins={lastReward.coins} gems={lastReward.gems} onDone={clearLastReward} />}
      </Screen>
    );
  }

  return null;
}
