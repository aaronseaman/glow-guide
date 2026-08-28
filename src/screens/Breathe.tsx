import { useEffect, useRef, useState } from 'preact/hooks';
import { Art, Button, Card } from '../components/ui';
import { GUIDES_BY_ID } from '../content/guides';
import { useApp } from '../state/store';

const PHASES = [
  { label: 'In', seconds: 4 },
  { label: 'Hold', seconds: 2 },
  { label: 'Out', seconds: 6 },
] as const;

/** A four-two-six breath. Ends itself after five rounds rather than running forever. */
export function Breathe() {
  const { profile } = useApp();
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

  if (!profile) return null;
  const guide = GUIDES_BY_ID[profile.guideId];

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
    </div>
  );
}
