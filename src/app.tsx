import { useEffect, useState } from 'preact/hooks';
import { Art, Button, Card, Sheet, TabBar, type Tab } from './components/ui';
import { GUIDES_BY_ID } from './content/guides';
import { isCrisisLevel, shouldOfferScreening } from './safety/machine';
import { Breathe } from './screens/Breathe';
import { CloseUp } from './screens/CloseUp';
import { Collection } from './screens/Collection';
import { ConflictReset } from './screens/ConflictReset';
import { Crisis } from './screens/Crisis';
import { GuessGame } from './screens/GuessGame';
import { HelpMeSayThis } from './screens/HelpMeSayThis';
import { Home } from './screens/Home';
import { IntimacyPreferences } from './screens/IntimacyPreferences';
import { Journey } from './screens/Journey';
import { Onboarding } from './screens/Onboarding';
import { PinLock } from './screens/PinLock';
import { RepairAttempts } from './screens/RepairAttempts';
import { Screening } from './screens/Screening';
import { SettingsScreen } from './screens/Settings';
import { SexyTime } from './screens/SexyTime';
import { Shop } from './screens/Shop';
import { Summon } from './screens/Summon';
import { Tend } from './screens/Tend';
import { Trends } from './screens/Trends';
import { WeatherCheck } from './screens/WeatherCheck';
import { acceptCelebration, applySafetyEvent, boot, useApp } from './state/store';

const TABS: Tab[] = [
  { id: 'home', label: 'Home', glyph: 'home' },
  { id: 'journey', label: 'Journey', glyph: 'journey' },
  { id: 'breathe', label: 'Breathe', glyph: 'breathe' },
  { id: 'shop', label: 'Shop', glyph: 'chest' },
  { id: 'more', label: 'More', glyph: 'more' },
];

type Route =
  | 'tabs'
  | 'tend'
  | 'weather'
  | 'screening'
  | 'sexy-time'
  | 'intimacy-prefs'
  | 'help-me-say-this'
  | 'conflict-reset'
  | 'repair-attempts'
  | 'trends'
  | 'collection'
  | 'summon'
  | 'guess-game'
  | 'close-up';

export function App() {
  const app = useApp();
  const [tab, setTab] = useState('home');
  const [route, setRoute] = useState<Route>('tabs');

  useEffect(() => {
    void boot();
  }, []);

  useEffect(() => {
    if (app.profile) document.documentElement.dataset.theme = app.profile.theme;
    if (app.settings) {
      document.documentElement.dataset.motion = app.settings.reducedMotion ? 'reduced' : 'full';
      document.documentElement.dataset.text = app.settings.largeText ? 'large' : 'normal';
    }
  }, [app.profile?.theme, app.settings?.reducedMotion, app.settings?.largeText]);

  if (!app.ready) {
    return (
      <div class="boot">
        <p>Opening the garden…</p>
      </div>
    );
  }

  if (!app.profile?.profileCompleted) return <Onboarding />;

  // Crisis mode replaces the entire app. Nothing else renders — including the PIN
  // lock below, deliberately: a genuine crisis should never be gated behind a
  // forgotten PIN, and both people who'd use this app know it either way.
  if (app.safety && isCrisisLevel(app.safety.level)) return <Crisis />;

  if (app.locked) return <PinLock />;

  if (route === 'weather') {
    return <WeatherCheck onDone={() => setRoute('tabs')} onBack={() => setRoute('tabs')} />;
  }
  if (route === 'tend') {
    return <Tend onExit={() => setRoute('tabs')} />;
  }
  if (route === 'screening') {
    return <Screening onDone={() => setRoute('tabs')} />;
  }
  if (route === 'intimacy-prefs') {
    return <IntimacyPreferences onDone={() => setRoute('sexy-time')} />;
  }
  if (route === 'sexy-time') {
    return <SexyTime onExit={() => setRoute('tabs')} onPreferences={() => setRoute('intimacy-prefs')} />;
  }
  if (route === 'help-me-say-this') {
    return <HelpMeSayThis onDone={() => setRoute('tabs')} />;
  }
  if (route === 'conflict-reset') {
    return <ConflictReset onDone={() => setRoute('tabs')} />;
  }
  if (route === 'repair-attempts') {
    return <RepairAttempts onDone={() => setRoute('tabs')} />;
  }
  if (route === 'trends') {
    return <Trends onDone={() => setRoute('tabs')} />;
  }
  if (route === 'collection') {
    return <Collection onExit={() => setRoute('tabs')} onSummon={() => setRoute('summon')} />;
  }
  if (route === 'summon') {
    return <Summon onExit={() => setRoute('tabs')} onCollection={() => setRoute('collection')} />;
  }
  if (route === 'guess-game') {
    return <GuessGame onDone={() => setRoute('tabs')} />;
  }
  if (route === 'close-up') {
    return <CloseUp onDone={() => setRoute('tabs')} />;
  }

  const offerScreening = app.safety ? shouldOfferScreening(app.safety) : false;

  return (
    <div class="app">
      <main class="app__main">
        {tab === 'home' && <Home onTend={() => setRoute('tend')} onWeather={() => setRoute('weather')} />}
        {tab === 'journey' && (
          <Journey
            onTrends={() => setRoute('trends')}
            onHelpMeSayThis={() => setRoute('help-me-say-this')}
            onConflictReset={() => setRoute('conflict-reset')}
            onRepairAttempts={() => setRoute('repair-attempts')}
            onGuessGame={() => setRoute('guess-game')}
            onCloseUp={() => setRoute('close-up')}
          />
        )}
        {tab === 'breathe' && (
          <Breathe
            onSexyTime={() =>
              setRoute(app.intimacyPreferences.length === 0 ? 'intimacy-prefs' : 'sexy-time')
            }
          />
        )}
        {tab === 'shop' && <Shop onCollection={() => setRoute('collection')} />}
        {tab === 'more' && <SettingsScreen onScreening={() => setRoute('screening')} />}

        {tab === 'home' && offerScreening && app.safety?.level !== 'normal' && (
          <Card tone="soft">
            <h2 class="h-sm">A few set questions</h2>
            <p class="fine">
              Not a test, and nothing changes based on the answers except what I suggest. It takes about a
              minute.
            </p>
            <div class="row">
              <Button variant="secondary" onClick={() => setRoute('screening')}>
                Alright
              </Button>
              <Button
                variant="quiet"
                onClick={() => applySafetyEvent({ type: 'quiet-period', days: 0 })}
              >
                Not now
              </Button>
            </div>
          </Card>
        )}
      </main>

      <TabBar tabs={TABS} active={tab} onSelect={setTab} />

      <CelebrationOverlay />
    </div>
  );
}

function CelebrationOverlay() {
  const { pendingCelebrations, profile } = useApp();
  const next = pendingCelebrations[0];
  if (!next || !profile) return null;
  const guide = GUIDES_BY_ID[profile.guideId];

  return (
    <Sheet open onClose={() => void acceptCelebration(next)} title={next.title}>
      <div class="celebration">
        <Art id={next.artId} alt="" width={220} height={220} />
        <h2 class="prompt">{next.title}</h2>
        <p>{next.body}</p>
        <Art id={`${guide.artId}-celebrating`} alt={`${guide.name} celebrating`} width={110} height={110} />
        <Button full glyph="check" onClick={() => void acceptCelebration(next)}>
          Thank you
        </Button>
      </div>
    </Sheet>
  );
}
