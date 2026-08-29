import { useState } from 'preact/hooks';
import { Button, Card, RewardBurst, Screen } from '../components/ui';
import { drawPrompts, fillPrompt, type GuessPrompt } from '../content/guessGame';
import { clearLastReward, completeGuessGameRound, useApp } from '../state/store';

type Phase = 'pick-subject' | 'question' | 'reveal' | 'summary';
type Grade = 'yes' | 'close' | 'no';

const ROUND_LENGTH = 5;

/**
 * Two people, one device, no accounts — so grading is honest self-report by the
 * subject, not string-matching free text against a stored answer. Nothing about
 * either person's actual answers is saved; only that a round happened at all, for
 * the same lightweight engagement count every other tool in the app keeps.
 */
export function GuessGame({ onDone }: { onDone: () => void }) {
  const { profile, lastReward } = useApp();
  const [phase, setPhase] = useState<Phase>('pick-subject');
  const [subjectName, setSubjectName] = useState('');
  const [prompts, setPrompts] = useState<GuessPrompt[]>([]);
  const [index, setIndex] = useState(0);
  const [guessText, setGuessText] = useState('');
  const [grades, setGrades] = useState<Grade[]>([]);

  if (!profile) return null;
  const motherName = profile.name || 'you';
  const partnerName = profile.partner?.name;

  function startRound(name: string) {
    setSubjectName(name);
    setPrompts(drawPrompts(ROUND_LENGTH));
    setIndex(0);
    setGrades([]);
    setGuessText('');
    setPhase('question');
  }

  function submitGuess() {
    setPhase('reveal');
  }

  async function grade(g: Grade) {
    const next = [...grades, g];
    setGrades(next);
    if (index + 1 >= prompts.length) {
      await completeGuessGameRound();
      setPhase('summary');
    } else {
      setIndex(index + 1);
      setGuessText('');
      setPhase('question');
    }
  }

  if (phase === 'pick-subject') {
    return (
      <Screen title="Do you know me?" onBack={onDone}>
        <Card tone="soft">
          <p class="fine">
            A back-and-forth guessing game. Pick who this round is about — the other person guesses, and
            you decide afterward whether they got it. Nothing you answer is saved.
          </p>
        </Card>
        <div class="stack">
          <Button full onClick={() => startRound(motherName)}>
            About {motherName}
          </Button>
          {partnerName && (
            <Button full variant="secondary" onClick={() => startRound(partnerName)}>
              About {partnerName}
            </Button>
          )}
        </div>
        {!partnerName && (
          <p class="fine">
            Add a partner in More &rarr; You to play rounds about them too.
          </p>
        )}
      </Screen>
    );
  }

  const prompt = prompts[index];

  if (phase === 'question' && prompt) {
    return (
      <Screen title={`${index + 1} of ${prompts.length}`} onBack={onDone}>
        <Card tone="warm">
          <h2 class="prompt">{fillPrompt(prompt.question, subjectName)}</h2>
        </Card>
        <label class="field">
          <span>Your guess</span>
          <textarea
            rows={2}
            value={guessText}
            onInput={(e) => setGuessText((e.target as HTMLTextAreaElement).value)}
            placeholder="Type what you think it is"
          />
        </label>
        <Button full disabled={!guessText.trim()} onClick={submitGuess}>
          Lock it in
        </Button>
      </Screen>
    );
  }

  if (phase === 'reveal' && prompt) {
    return (
      <Screen title="Well?" onBack={onDone}>
        <Card tone="soft">
          <p class="fine">The guess:</p>
          <p>{guessText}</p>
        </Card>
        <p class="fine centre">
          {subjectName}, over to you — did they get it?
        </p>
        <div class="stack">
          <Button full variant="affirm" onClick={() => grade('yes')}>
            Nailed it
          </Button>
          <Button full variant="secondary" onClick={() => grade('close')}>
            Close enough
          </Button>
          <Button full variant="quiet" onClick={() => grade('no')}>
            Not quite
          </Button>
        </div>
      </Screen>
    );
  }

  if (phase === 'summary') {
    const yes = grades.filter((g) => g === 'yes').length;
    const close = grades.filter((g) => g === 'close').length;
    return (
      <Screen title="That's the round">
        <Card tone="warm">
          <h2 class="prompt">
            {yes} spot on{close ? `, ${close} close` : ''} out of {grades.length}
          </h2>
          <p class="fine centre">Not a score to beat next time — just a nice thing to notice.</p>
        </Card>
        <Button full onClick={() => setPhase('pick-subject')}>
          Play again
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
