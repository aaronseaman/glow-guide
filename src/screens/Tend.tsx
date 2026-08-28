import { useMemo, useState } from 'preact/hooks';
import { Art, Button, Card, GuideBubble, Screen, Tile } from '../components/ui';
import { Glyph, type GlyphName } from '../icons/Glyph';
import { GUIDES_BY_ID, say } from '../content/guides';
import { NEEDS } from '../content/needs';
import type { Quest } from '../content/quests';
import { suggestQuests, WIN_LADDER } from '../game/suggest';
import { energyCeilingFor } from '../game/weather';
import type { Helpfulness, NeedId } from '../db/types';
import { currentStage, recordAttempt, recordReflection, todayWeather, useApp } from '../state/store';

type Phase = 'need' | 'ladder' | 'offers' | 'doing' | 'reflect' | 'closed';

const REFLECTION_OPTIONS: { id: Helpfulness; label: string }[] = [
  { id: 'yes', label: 'Yes' },
  { id: 'a-little', label: 'A little' },
  { id: 'not-really', label: 'Not really' },
  { id: 'worse', label: 'Made it worse' },
];

export function Tend({ onExit }: { onExit: () => void }) {
  const { profile, settings, attempts, today } = useApp();
  const [phase, setPhase] = useState<Phase>('need');
  const [needId, setNeedId] = useState<NeedId>('me');
  const [minutes, setMinutes] = useState<number | null>(null);
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const [offers, setOffers] = useState<Quest[]>([]);
  const [active, setActive] = useState<Quest | null>(null);
  const [attemptId, setAttemptId] = useState<number | null>(null);
  const [closingLine, setClosingLine] = useState('');

  const stage = currentStage();
  const weather = todayWeather();

  const guide = profile ? GUIDES_BY_ID[profile.guideId] : null;

  const visibleNeeds = useMemo(
    () => NEEDS.filter((n) => n.id !== 'us' || (settings?.partnerContentEnabled && profile?.partner)),
    [settings?.partnerContentEnabled, profile?.partner],
  );

  if (!profile || !settings || !guide) return null;

  function pickOffers(need: NeedId, mins: number | null, exclude: Set<string>) {
    return suggestQuests({
      needId: need,
      stage,
      energyCeiling: energyCeilingFor(weather),
      hasPartner: Boolean(profile!.partner),
      partnerContentEnabled: settings!.partnerContentEnabled,
      mojoEnabled: settings!.mojoEnabled,
      minutesAvailable: mins,
      attempts,
      count: 3,
      exclude,
    });
  }

  function chooseNeed(id: NeedId) {
    setNeedId(id);
    const next = pickOffers(id, minutes, seen);
    setOffers(next);
    setSeen(new Set([...seen, ...next.map((q) => q.id)]));
    setPhase('offers');
  }

  function easier() {
    const next = pickOffers(needId, minutes ?? 2, seen);
    if (next.length === 0) {
      setPhase('ladder');
      return;
    }
    setOffers(next);
    setSeen(new Set([...seen, ...next.map((q) => q.id)]));
  }

  async function chooseLadder(mins: number | null, isNothing: boolean) {
    setMinutes(mins);
    if (isNothing) {
      // The honest bottom rung. It is rewarded exactly like a completed quest of its size.
      await recordAttempt({
        questId: 'nothing-in-me',
        needId,
        outcome: 'nothing-in-me',
        minutesOffered: null,
      });
      setClosingLine(say(profile!.guideId, 'nothing-in-me'));
      setPhase('closed');
      return;
    }
    const next = pickOffers(needId, mins, new Set());
    setOffers(next);
    setSeen(new Set(next.map((q) => q.id)));
    setPhase('offers');
  }

  async function start(q: Quest) {
    setActive(q);
    setPhase('doing');
  }

  async function finish(outcome: 'completed' | 'skipped' | 'not-today') {
    if (!active) return;
    const id = await recordAttempt({
      questId: active.id,
      needId,
      outcome,
      minutesOffered: minutes,
    });
    setAttemptId(id);
    if (outcome === 'completed') {
      setPhase('reflect');
    } else {
      setClosingLine(say(profile!.guideId, 'quest-skipped'));
      setPhase('closed');
    }
  }

  async function reflect(h: Helpfulness) {
    if (attemptId !== null) await recordReflection(attemptId, h);
    setClosingLine(
      h === 'worse' ? say(profile!.guideId, 'made-it-worse') : say(profile!.guideId, 'quest-done'),
    );
    setPhase('closed');
  }

  const tapering = (today?.interactions ?? 0) >= 4;

  /* --------------------------- render --------------------------- */

  if (phase === 'need') {
    return (
      <Screen onBack={onExit} title="Today">
        <GuideBubble text={say(profile.guideId, 'need-prompt')} artId={guide.artId} name={guide.name} />
        <div class="tile-grid">
          {visibleNeeds.map((n) => (
            <Tile
              key={n.id}
              label={n.label}
              hint={n.hint}
              glyph={n.glyph as GlyphName}
              tone={n.tone}
              onClick={() => chooseNeed(n.id)}
            />
          ))}
        </div>
        <Button variant="secondary" full glyph="spark" onClick={() => setPhase('ladder')}>
          Give me a win
        </Button>
      </Screen>
    );
  }

  if (phase === 'ladder') {
    return (
      <Screen onBack={() => setPhase('need')} title="Give me a win">
        <h2 class="prompt">How much is in you right now?</h2>
        <Art id={`${guide.artId}-listening`} alt={`${guide.name} waiting`} width={170} height={170} className="centre-art" />
        <div class="stack">
          {WIN_LADDER.map((rung) => (
            <Button
              key={rung.id}
              variant={rung.minutes === null ? 'quiet' : 'secondary'}
              full
              onClick={() => chooseLadder(rung.minutes, rung.minutes === null)}
            >
              {rung.label}
            </Button>
          ))}
        </div>
        <p class="fine centre">Every one of these counts the same. Including the last one.</p>
      </Screen>
    );
  }

  if (phase === 'offers') {
    return (
      <Screen onBack={() => setPhase('need')} title="A few small things">
        <GuideBubble text={say(profile.guideId, 'quest-offered')} artId={guide.artId} name={guide.name} />
        {offers.length === 0 && (
          <Card tone="soft">
            <p>Nothing left in this corner today. That is allowed too.</p>
          </Card>
        )}
        <div class="stack">
          {offers.map((q) => (
            <Card key={q.id} tone="plain">
              <div class="quest">
                <div class="quest__time">
                  <Glyph name="clock" size={15} />
                  {q.minutes < 1 ? '30 sec' : `${q.minutes} min`}
                </div>
                <h3>{q.title}</h3>
                <p>{q.description}</p>
                <Button full glyph="check" onClick={() => start(q)}>
                  Try this
                </Button>
              </div>
            </Card>
          ))}
        </div>
        <div class="stack">
          <Button variant="secondary" full glyph="refresh" onClick={easier}>
            Give me something easier
          </Button>
          <Button variant="quiet" full onClick={onExit}>
            Not today
          </Button>
        </div>
      </Screen>
    );
  }

  if (phase === 'doing' && active) {
    return (
      <Screen onBack={() => setPhase('offers')} title={active.minutes < 1 ? '30 seconds' : `${active.minutes} minutes`}>
        <Card tone="warm">
          <h2 class="prompt">{active.title}</h2>
          <p>{active.description}</p>
        </Card>
        <Art id={`${guide.artId}-breathing`} alt={`${guide.name} settled`} width={200} height={200} className="centre-art" />
        <Button full variant="affirm" glyph="check" onClick={() => finish('completed')}>
          I did it
        </Button>
        <Button variant="quiet" full onClick={() => finish('skipped')}>
          Not this one
        </Button>
      </Screen>
    );
  }

  if (phase === 'reflect') {
    return (
      <Screen title="One question">
        <h2 class="prompt">Did that give you anything?</h2>
        <p class="fine centre">Honest answers make the next suggestion better. There is no wrong one.</p>
        <div class="stack">
          {REFLECTION_OPTIONS.map((o) => (
            <Button key={o.id} variant="secondary" full onClick={() => reflect(o.id)}>
              {o.label}
            </Button>
          ))}
          <Button variant="quiet" full onClick={() => reflect('unanswered')}>
            Rather not say
          </Button>
        </div>
      </Screen>
    );
  }

  return (
    <Screen title="Done">
      <div class="closed">
        <Art id={`${guide.artId}-proud`} alt={`${guide.name} pleased`} width={200} height={200} />
        <h2 class="prompt">{closingLine}</h2>
        {tapering && <p class="fine centre">{say(profile.guideId, 'enough-for-today')}</p>}
      </div>
      <Button full onClick={onExit}>
        Back to the garden
      </Button>
      {!tapering && (
        <Button variant="quiet" full onClick={() => setPhase('need')}>
          One more thing
        </Button>
      )}
    </Screen>
  );
}
