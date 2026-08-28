import { useState } from 'preact/hooks';
import { Art, Button, Card } from '../components/ui';
import { GUIDES } from '../content/guides';
import type { Child, GuideId, Profile } from '../db/types';
import { isValidDayKey, toDayKey } from '../util/date';
import { saveProfile } from '../state/store';

/**
 * First run. Five short steps, every one skippable except the mother's name and guide.
 * There is no age gate: Glow Guide is an adults-only product, and asking a woman to
 * prove her age before she can be looked after would be its own small insult.
 */
type Step = 'welcome' | 'you' | 'children' | 'partner' | 'guide';

const STEPS: Step[] = ['welcome', 'you', 'children', 'partner', 'guide'];

export function Onboarding() {
  const [step, setStep] = useState<Step>('welcome');
  const [name, setName] = useState('');
  const [birthday, setBirthday] = useState('');
  const [children, setChildren] = useState<Child[]>([]);
  const [partnerName, setPartnerName] = useState('');
  const [partnerLabel, setPartnerLabel] = useState('partner');
  const [guideId, setGuideId] = useState<GuideId>('maple');
  const [error, setError] = useState('');

  const index = STEPS.indexOf(step);
  const go = (n: number) => setStep(STEPS[Math.min(STEPS.length - 1, Math.max(0, index + n))]);

  async function finish() {
    const patch: Partial<Profile> = {
      name: name.trim() || 'you',
      birthday: birthday && isValidDayKey(birthday) ? birthday : undefined,
      children: children.filter((c) => c.name.trim() && isValidDayKey(c.birthday)),
      partner: partnerName.trim() ? { name: partnerName.trim(), label: partnerLabel } : undefined,
      guideId,
      profileCompleted: true,
    };
    await saveProfile(patch);
  }

  function addChild() {
    setChildren((cs) => [...cs, { id: crypto.randomUUID(), name: '', birthday: '' }]);
  }

  function updateChild(id: string, patch: Partial<Child>) {
    setChildren((cs) => cs.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  }

  return (
    <div class="onboarding">
      <div class="onboarding__body">
        {step === 'welcome' && (
          <div class="ob-welcome">
            <Art id="intro-page-1" alt="A path leading into a quiet garden" width={320} height={320} />
            <h1>A soft place for real days.</h1>
            <p>
              Small steps, kind words, and a guide who gets it. Nothing here keeps score, and nothing here
              needs you every day.
            </p>
            <p class="fine">
              Everything you write stays on this phone. No account, no sign-in, nothing sent anywhere.
            </p>
          </div>
        )}

        {step === 'you' && (
          <div class="ob-step">
            <h1>What should I call you?</h1>
            <label class="field">
              <span>Your name</span>
              <input
                value={name}
                onInput={(e) => setName((e.target as HTMLInputElement).value)}
                placeholder="However you like to be called"
                autocomplete="given-name"
              />
            </label>
            <label class="field">
              <span>Your birthday (optional)</span>
              <input
                type="date"
                value={birthday}
                max={toDayKey()}
                onInput={(e) => setBirthday((e.target as HTMLInputElement).value)}
              />
            </label>
            <p class="fine">Only used so someone remembers it. You can leave it blank.</p>
          </div>
        )}

        {step === 'children' && (
          <div class="ob-step">
            <h1>Who else is in the house?</h1>
            <p class="fine">Birthdays let me time things sensibly. You can add more later, or none at all.</p>
            {children.map((c) => (
              <Card key={c.id} tone="soft">
                <label class="field">
                  <span>Name</span>
                  <input value={c.name} onInput={(e) => updateChild(c.id, { name: (e.target as HTMLInputElement).value })} />
                </label>
                <label class="field">
                  <span>Birthday</span>
                  <input
                    type="date"
                    value={c.birthday}
                    max={toDayKey()}
                    onInput={(e) => updateChild(c.id, { birthday: (e.target as HTMLInputElement).value })}
                  />
                </label>
                <button class="link-btn" onClick={() => setChildren((cs) => cs.filter((x) => x.id !== c.id))}>
                  Remove
                </button>
              </Card>
            ))}
            <Button variant="secondary" glyph="plus" onClick={addChild} full>
              Add a child
            </Button>
          </div>
        )}

        {step === 'partner' && (
          <div class="ob-step">
            <h1>Is there another adult in this?</h1>
            <p class="fine">Skipping this is completely fine, and nothing is hidden from you if you do.</p>
            <label class="field">
              <span>Their name</span>
              <input value={partnerName} onInput={(e) => setPartnerName((e.target as HTMLInputElement).value)} />
            </label>
            <label class="field">
              <span>What do you call them?</span>
              <select value={partnerLabel} onChange={(e) => setPartnerLabel((e.target as HTMLSelectElement).value)}>
                <option value="partner">Partner</option>
                <option value="husband">Husband</option>
                <option value="wife">Wife</option>
                <option value="co-parent">Co-parent</option>
                <option value="other half">Other half</option>
              </select>
            </label>
          </div>
        )}

        {step === 'guide' && (
          <div class="ob-step">
            <h1>Who would you like with you?</h1>
            <p class="fine">They all do the same job. They just sound different doing it.</p>
            <div class="guide-board">
              {GUIDES.map((g) => (
                <button
                  key={g.id}
                  class={`guide-card ${guideId === g.id ? 'is-selected' : ''}`}
                  onClick={() => setGuideId(g.id)}
                  aria-pressed={guideId === g.id ? 'true' : 'false'}
                >
                  <Art id={`${g.artId}-idle-front`} alt={`${g.name}, a ${g.species}`} width={120} height={120} />
                  <b>{g.name}</b>
                  <span class="guide-card__tagline">{g.tagline}</span>
                  <span class="guide-card__blurb">{g.blurb.join(' ')}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {error && <p class="error">{error}</p>}
      </div>

      <footer class="onboarding__foot">
        <div class="dots" aria-hidden="true">
          {STEPS.map((s) => (
            <span key={s} class={s === step ? 'is-on' : ''} />
          ))}
        </div>
        <div class="onboarding__actions">
          {index > 0 && (
            <Button variant="quiet" onClick={() => go(-1)}>
              Back
            </Button>
          )}
          {step !== 'guide' ? (
            <Button
              full
              onClick={() => {
                if (step === 'you' && !name.trim()) {
                  setError('I need something to call you. A nickname is fine.');
                  return;
                }
                setError('');
                go(1);
              }}
            >
              {step === 'welcome' ? 'Start' : 'Next'}
            </Button>
          ) : (
            <Button full glyph="check" onClick={finish}>
              This one
            </Button>
          )}
        </div>
      </footer>
    </div>
  );
}
