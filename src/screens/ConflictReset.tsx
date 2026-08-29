import { useEffect, useState } from 'preact/hooks';
import { Button, Card, Screen } from '../components/ui';
import { CONFLICT_RESET_STEPS } from '../content/communicationTools';
import { logEvent } from '../state/store';

/** Six short steps, one at a time. Deliberately no walls of text — this is meant to be
 *  usable while actually upset, not read calmly beforehand. */
export function ConflictReset({ onDone }: { onDone: () => void }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    void logEvent('communication-conflict-reset');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const step = CONFLICT_RESET_STEPS[index];
  const isLast = index === CONFLICT_RESET_STEPS.length - 1;

  return (
    <Screen title="Conflict reset" onBack={onDone}>
      <p class="fine centre">
        Step {index + 1} of {CONFLICT_RESET_STEPS.length}
      </p>
      <Card tone="soft">
        <h2 class="prompt">{step.question}</h2>
        {step.hint && <p class="fine">{step.hint}</p>}
      </Card>

      <div class="stack">
        {!isLast ? (
          <Button full onClick={() => setIndex((i) => i + 1)}>
            Next
          </Button>
        ) : (
          <Button full glyph="check" onClick={onDone}>
            That's the sentence — go say it
          </Button>
        )}
        {index > 0 && (
          <Button variant="quiet" full onClick={() => setIndex((i) => i - 1)}>
            Back
          </Button>
        )}
        <Button variant="quiet" full onClick={onDone}>
          Stop here
        </Button>
      </div>
    </Screen>
  );
}
