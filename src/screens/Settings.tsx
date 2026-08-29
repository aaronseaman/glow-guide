import { useEffect, useRef, useState } from 'preact/hooks';
import { Art, Button, Card, Purse, Sheet } from '../components/ui';
import { GUIDE_UNLOCK_COST, GUIDES } from '../content/guides';
import { MOJO_STAGES } from '../content/mojoQuests';
import { crisisResources, PARTNER_SUPPORT_NOTE } from '../content/safetyRules';
import {
  APP_VERSION,
  dataSummary,
  type DataSummaryRow,
  deleteActivityHistory,
  deleteEverything,
  deleteIntimacyPreferences,
  exportAll,
  importAll,
  resetRewards,
  SCHEMA_VERSION,
} from '../db/db';
import type { Settings as SettingsRow } from '../db/types';
import { isValidPinFormat } from '../safety/pin';
import {
  boot,
  disablePin,
  ownsGuide,
  refresh,
  reportPartnerRisk,
  saveProfile,
  saveSettings,
  setPin,
  switchGuide,
  useApp,
} from '../state/store';

const THEMES: { id: 'dawn' | 'blossom' | 'meadow' | 'tide'; label: string }[] = [
  { id: 'dawn', label: 'Dawn' },
  { id: 'blossom', label: 'Blossom' },
  { id: 'meadow', label: 'Meadow' },
  { id: 'tide', label: 'Tide' },
];

const REGIONS: { id: SettingsRow['region']; label: string }[] = [
  { id: 'us', label: 'United States' },
  { id: 'uk', label: 'United Kingdom' },
  { id: 'ca', label: 'Canada' },
  { id: 'au', label: 'Australia' },
  { id: 'nz', label: 'New Zealand' },
  { id: 'ie', label: 'Ireland' },
  { id: 'other', label: 'Somewhere else' },
];

export function SettingsScreen({ onScreening }: { onScreening: () => void }) {
  const { profile, settings, mojo, wallet } = useApp();
  const [confirm, setConfirm] = useState<null | 'history' | 'rewards' | 'everything' | 'intimacy'>(null);
  const [note, setNote] = useState('');
  const [showSupport, setShowSupport] = useState(false);
  const [pinDraft, setPinDraft] = useState('');
  const [pinConfirmDraft, setPinConfirmDraft] = useState('');
  const [pinError, setPinError] = useState('');
  const [showDataSummary, setShowDataSummary] = useState(false);
  const [summaryRows, setSummaryRows] = useState<DataSummaryRow[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!showDataSummary) return;
    void dataSummary().then(setSummaryRows);
  }, [showDataSummary]);

  if (!profile || !settings) return null;

  async function submitPin() {
    setPinError('');
    if (!isValidPinFormat(pinDraft)) {
      setPinError('4 to 8 digits.');
      return;
    }
    if (pinDraft !== pinConfirmDraft) {
      setPinError('Those two didn\u2019t match.');
      return;
    }
    await setPin(pinDraft);
    setPinDraft('');
    setPinConfirmDraft('');
    setNote('PIN set. You\u2019ll need it next time the app opens.');
  }

  async function download() {
    const bundle = await exportAll();
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `glow-guide-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setNote('Exported. That file is the only copy that leaves this device, and only because you asked.');
  }

  async function upload(e: Event) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      await importAll(JSON.parse(text));
      await boot();
      setNote('Imported.');
    } catch (err) {
      setNote(err instanceof Error ? err.message : 'That file could not be read.');
    } finally {
      input.value = '';
    }
  }

  return (
    <div class="settings">
      <Card>
        <h2 class="h-sm">You</h2>
        <label class="field">
          <span>Name</span>
          <input value={profile.name} onInput={(e) => saveProfile({ name: (e.target as HTMLInputElement).value })} />
        </label>
        <label class="field">
          <span>Theme</span>
          <div class="swatches">
            {THEMES.map((t) => (
              <button
                key={t.id}
                class={`swatch swatch--${t.id} ${profile.theme === t.id ? 'is-on' : ''}`}
                onClick={() => saveProfile({ theme: t.id })}
                aria-label={t.label}
                aria-pressed={profile.theme === t.id ? 'true' : 'false'}
              />
            ))}
          </div>
        </label>
      </Card>

      <Card>
        <div class="row row--between">
          <h2 class="h-sm">Your guide</h2>
          {wallet && <Purse coins={wallet.coins} gems={wallet.gems} />}
        </div>
        <p class="fine">
          Switching to a guide you already have is free, any time. A new one costs {GUIDE_UNLOCK_COST.coins}{' '}
          coins, once — after that it's yours for good, same as anything else in the shop.
        </p>
        <div class="guide-picker">
          {GUIDES.map((g) => {
            const active = profile.guideId === g.id;
            const owned = ownsGuide(g.id);
            return (
              <button
                key={g.id}
                class={`guide-picker__item ${active ? 'is-active' : ''}`}
                onClick={async () => {
                  const r = await switchGuide(g.id, GUIDE_UNLOCK_COST);
                  setNote(
                    r.ok
                      ? active
                        ? ''
                        : `${g.name} is with you now.`
                      : (r.message ?? ''),
                  );
                }}
              >
                <Art id={`${g.artId}-idle-front`} alt={g.name} width={64} height={64} />
                <b>{g.name}</b>
                {active && <span class="pill">Current</span>}
                {!active && owned && <span class="pill pill--quiet">Owned</span>}
                {!active && !owned && <span class="pill pill--quiet">{GUIDE_UNLOCK_COST.coins} coins</span>}
              </button>
            );
          })}
        </div>
      </Card>

      <Card>
        <h2 class="h-sm">Little settings</h2>
        <Toggle
          label="Gentle nudges"
          hint="A quiet prompt while the app is open. Never a notification that chases you."
          checked={settings.gentleNudges}
          onChange={(v) => saveSettings({ gentleNudges: v })}
        />
        <label class="field">
          <span>Daily reminder</span>
          <input
            type="time"
            value={settings.reminderTime ?? ''}
            onInput={(e) => saveSettings({ reminderTime: (e.target as HTMLInputElement).value || null })}
          />
        </label>
        <p class="fine">
          iPhones cannot wake this app in the background without a server, so this shows when you next open
          it rather than buzzing your phone. Nothing in Glow Guide depends on reminders.
        </p>
        <Toggle
          label="Reduce motion"
          hint="Turns off the drifting and breathing animations."
          checked={settings.reducedMotion}
          onChange={(v) => {
            saveSettings({ reducedMotion: v });
            document.documentElement.dataset.motion = v ? 'reduced' : 'full';
          }}
        />
        <Toggle
          label="Larger text"
          checked={settings.largeText}
          onChange={(v) => {
            saveSettings({ largeText: v });
            document.documentElement.dataset.text = v ? 'large' : 'normal';
          }}
        />
      </Card>

      <Card>
        <h2 class="h-sm">Support and safety</h2>
        <Button variant="secondary" full onClick={() => setShowSupport(true)}>
          See crisis resources
        </Button>
        <p class="fine">
          These are always here, whether or not anything is flagged right now — you never have to be in
          crisis mode to see them.
        </p>
        <label class="field">
          <span>Where you are</span>
          <select
            value={settings.region}
            onChange={(e) => saveSettings({ region: (e.target as HTMLSelectElement).value as SettingsRow['region'] })}
          >
            {REGIONS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
        </label>
        <p class="fine">Only used to show the right crisis numbers. It is not sent anywhere.</p>

        <Button variant="secondary" full onClick={onScreening}>
          Answer the set questions
        </Button>
        <p class="fine">
          A standard two-question screen, with a longer one if the first two suggest it is worth doing. You
          can stop at any point.
        </p>

        <Toggle
          label="Include quests about my partner"
          hint="Turn this off and nothing will ever suggest talking to them."
          checked={settings.partnerContentEnabled}
          onChange={(v) => saveSettings({ partnerContentEnabled: v })}
        />
        <details class="disclosure">
          <summary>If home does not feel safe</summary>
          <p class="fine">{PARTNER_SUPPORT_NOTE}</p>
          <Button
            variant="quiet"
            full
            onClick={async () => {
              await reportPartnerRisk();
              setNote('Partner quests are off. Support numbers are on the front of the app now.');
            }}
          >
            Turn off partner quests and show me support
          </Button>
        </details>
      </Card>

      <Card>
        <h2 class="h-sm">Mojo &amp; Sexy Time</h2>
        <p class="fine">
          One switch for the whole intimate-wellness side of the app: the Mojo ladder below, and Sexy
          Time — a shuffle-through of activities on the Breathe page, shaped by a one-time preference
          checklist. It rewards comfort, honesty and saying no. It never asks about sex you have had, how
          often, or whether anyone else was happy with it, and no reward here is ever tied to a specific
          act happening.
        </p>
        <Toggle
          label="Turn on Mojo &amp; Sexy Time"
          checked={settings.mojoEnabled}
          onChange={(v) => saveSettings({ mojoEnabled: v })}
        />
        {settings.mojoEnabled && mojo && (
          <ol class="ladder">
            {MOJO_STAGES.map((s, i) => (
              <li key={s.id} class={i <= mojo.stageIndex ? 'is-on' : ''}>
                <b>{s.label}</b>
                <span class="fine">{s.blurb}</span>
              </li>
            ))}
          </ol>
        )}
        {settings.mojoEnabled && (
          <p class="fine">
            If anything hurts, stop and tell a clinician. Pain is common after birth and it is treatable —
            it is not something to push through. Any preference marked "no" in Sexy Time is permanent and
            is never suggested again, no matter what.
          </p>
        )}
      </Card>

      <Card>
        <h2 class="h-sm">Privacy lock</h2>
        <p class="fine">
          A quick PIN before the app opens \u2014 just to keep this off the screen if someone else picks up
          the phone. This is a courtesy screen, not real security: it doesn't encrypt anything, and anyone
          with the device itself and enough patience could still get at the data underneath.
        </p>
        {settings.pinEnabled ? (
          <>
            <p class="fine">A PIN is set.</p>
            <Button
              variant="quiet"
              full
              onClick={async () => {
                await disablePin();
                setNote('PIN removed.');
              }}
            >
              Remove PIN
            </Button>
          </>
        ) : (
          <>
            <label class="field">
              <span>New PIN (4\u20138 digits)</span>
              <input
                type="password"
                inputMode="numeric"
                maxLength={8}
                value={pinDraft}
                onInput={(e) => setPinDraft((e.target as HTMLInputElement).value.replace(/\D/g, ''))}
              />
            </label>
            <label class="field">
              <span>Confirm PIN</span>
              <input
                type="password"
                inputMode="numeric"
                maxLength={8}
                value={pinConfirmDraft}
                onInput={(e) => setPinConfirmDraft((e.target as HTMLInputElement).value.replace(/\D/g, ''))}
              />
            </label>
            {pinError && <p class="error">{pinError}</p>}
            <Button variant="secondary" full onClick={submitPin}>
              Set PIN
            </Button>
          </>
        )}
      </Card>

      <Card>
        <h2 class="h-sm">Privacy and data</h2>
        <p class="fine">
          Everything lives in this browser on this device. There is no account, no analytics, and the app
          makes no network requests once it is installed. Deleting it from your home screen deletes the data
          with it.
        </p>
        <Button variant="secondary" full onClick={() => setShowDataSummary(true)}>
          See what's stored
        </Button>
        <Button variant="secondary" full onClick={download}>
          Export everything (JSON)
        </Button>
        <Button variant="secondary" full onClick={() => fileRef.current?.click()}>
          Import a file
        </Button>
        <input ref={fileRef} type="file" accept="application/json" class="visually-hidden" onChange={upload} />
        <Button variant="quiet" full onClick={() => setConfirm('history')}>
          Delete activity history
        </Button>
        <Button variant="quiet" full onClick={() => setConfirm('rewards')}>
          Reset rewards
        </Button>
        <Button variant="quiet" full onClick={() => setConfirm('intimacy')}>
          Clear Sexy Time preferences
        </Button>
        <Button variant="quiet" full onClick={() => setConfirm('everything')}>
          Delete everything
        </Button>
        {note && <p class="fine">{note}</p>}
        <p class="fine">
          Version {APP_VERSION}, data format {SCHEMA_VERSION}.
        </p>
      </Card>

      <Sheet open={showSupport} onClose={() => setShowSupport(false)} title="Crisis resources">
        <p class="fine">Available any time, whatever is or isn't flagged right now.</p>
        {crisisResources(settings.region).map((r) => (
          <div key={r.name} class="support-resource">
            <b>{r.name}</b>
            <span class="fine">{r.detail}</span>
            {r.action && (
              <a class="link-btn" href={r.action}>
                {r.actionLabel ?? 'Call'}
              </a>
            )}
          </div>
        ))}
        {settings.crisisContacts.length > 0 && (
          <>
            <h3 class="h-sm">People you told me about</h3>
            {settings.crisisContacts.map((c) => (
              <div key={c.id} class="support-resource">
                <b>{c.name}</b>
                <a class="link-btn" href={`tel:${c.phone}`}>
                  Call {c.name}
                </a>
              </div>
            ))}
          </>
        )}
        <Button full onClick={() => setShowSupport(false)}>
          Close
        </Button>
      </Sheet>

      <Sheet open={showDataSummary} onClose={() => setShowDataSummary(false)} title="What's stored">
        <p class="fine">Counts only \u2014 not the content itself. All of it stays on this device.</p>
        <div class="stack">
          {summaryRows.map((row) => (
            <div key={row.label} class="row row--between">
              <span>{row.label}</span>
              <b>{row.count}</b>
            </div>
          ))}
        </div>
        <Button full onClick={() => setShowDataSummary(false)}>
          Close
        </Button>
      </Sheet>

      <Sheet open={confirm !== null} onClose={() => setConfirm(null)} title="Are you sure?">
        {confirm === 'history' && <p>This removes your check-ins, weather and reflections. Your world and stars stay.</p>}
        {confirm === 'rewards' && <p>This sets coins, gems and unlocked items back to nothing. Your stars stay, because you earned them.</p>}
        {confirm === 'intimacy' && <p>This clears every Sexy Time preference. You'll see the checklist again next time you open it.</p>}
        {confirm === 'everything' && <p>This deletes the whole thing, including your profile. It cannot be undone.</p>}
        <Button
          full
          variant="crisis"
          onClick={async () => {
            if (confirm === 'history') await deleteActivityHistory();
            if (confirm === 'rewards') await resetRewards();
            if (confirm === 'intimacy') await deleteIntimacyPreferences();
            if (confirm === 'everything') {
              await deleteEverything();
              await boot();
            }
            await refresh();
            setConfirm(null);
            setNote('Done.');
          }}
        >
          Yes, do it
        </Button>
        <Button variant="quiet" full onClick={() => setConfirm(null)}>
          Cancel
        </Button>
      </Sheet>
    </div>
  );
}

function Toggle({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label class="toggle">
      <span>
        <b>{label}</b>
        {hint && <span class="fine">{hint}</span>}
      </span>
      <input type="checkbox" checked={checked} onChange={(e) => onChange((e.target as HTMLInputElement).checked)} />
      <span class="toggle__track" aria-hidden="true" />
    </label>
  );
}
