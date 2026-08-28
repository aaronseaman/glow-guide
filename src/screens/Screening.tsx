import { useState } from 'preact/hooks';
import { Button, Card, Screen } from '../components/ui';
import { PHQ2, PHQ9, scorePHQ2, scorePHQ9, type ScreeningQuestion } from '../content/safetyRules';
import { db } from '../db/db';
import { applySafetyEvent, refresh, useApp } from '../state/store';

/**
 * The validated screen, kept deliberately separate from daily weather. It is offered,
 * never demanded, and can be stopped at any point without consequence.
 */
export function Screening({ onDone }: { onDone: () => void }) {
  const { settings } = useApp();
  const [instrument, setInstrument] = useState<'phq2' | 'phq9'>('phq2');
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<{ headline: string; body: string } | null>(null);

  const questions: ScreeningQuestion[] = instrument === 'phq2' ? PHQ2 : PHQ9;
  const index = answers.length;

  if (!settings) return null;

  async function answer(value: number) {
    const next = [...answers, value];
    setAnswers(next);
    if (next.length < questions.length) return;

    if (instrument === 'phq2') {
      const { score, positive } = scorePHQ2(next);
      await db.screenings.add({
        at: Date.now(),
        instrument: 'phq2',
        answers: next,
        score,
        selfHarmItem: null,
        resultLevel: positive ? 'watch' : 'normal',
      });
      if (positive) {
        // Continue into the full instrument, with a clear explanation of why.
        setInstrument('phq9');
        setAnswers([]);
        return;
      }
      await applySafetyEvent({ type: 'screening-result', level: 'normal', reason: 'a low screening score' });
      setResult({ headline: 'Thanks for answering.', body: 'Nothing in this needs action today.' });
      await refresh();
      return;
    }

    const r = scorePHQ9(next);
    await db.screenings.add({
      at: Date.now(),
      instrument: 'phq9',
      answers: next,
      score: r.score,
      selfHarmItem: r.selfHarmItem,
      resultLevel: r.level,
    });
    await applySafetyEvent({ type: 'screening-result', level: r.level, reason: 'your answers just now' });
    setResult({ headline: r.headline, body: r.body });
    await refresh();
  }

  if (result) {
    return (
      <Screen title="Thank you">
        <Card tone="soft">
          <h2 class="prompt">{result.headline}</h2>
          <p>{result.body}</p>
        </Card>
        <p class="fine">
          These questions are a standard screening tool, not a diagnosis. Only a clinician can do that, and
          they will want to know what you answered here.
        </p>
        <Button full onClick={onDone}>
          Close
        </Button>
      </Screen>
    );
  }

  const q = questions[index];

  return (
    <Screen title={instrument === 'phq2' ? 'Two questions' : 'A few more'} onBack={onDone}>
      {instrument === 'phq9' && index === 0 && (
        <Card tone="soft">
          <p>
            Your first two answers were in a range where the longer set is worth doing. It is nine questions
            and you can stop at any point.
          </p>
        </Card>
      )}

      <p class="fine">
        Question {index + 1} of {questions.length}
      </p>
      <h2 class="prompt">{q.text}</h2>

      <div class="stack">
        {q.options.map((o) => (
          <Button key={o.value} variant="secondary" full onClick={() => answer(o.value)}>
            {o.label}
          </Button>
        ))}
      </div>

      <Button variant="quiet" full onClick={onDone}>
        Stop here
      </Button>
      <p class="fine">Stopping costs you nothing, and nothing is saved until you finish.</p>
    </Screen>
  );
}
