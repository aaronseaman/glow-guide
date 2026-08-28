import { useEffect, useState } from 'preact/hooks';
import { Art, Button, Card, Sheet, TabBar, type Tab } from './components/ui';
import { GUIDES_BY_ID } from './content/guides';
import { isCrisisLevel, shouldOfferScreening } from './safety/machine';
import { Breathe } from './screens/Breathe';
import { Crisis } from './screens/Crisis';
import { Home } from './screens/Home';
import { Journey } from './screens/Journey';
import { Onboarding } from './screens/Onboarding';
import { Screening } from './screens/Screening';
import { SettingsScreen } from './screens/Settings';
import { Shop } from './screens/Shop';
import { Tend } from './screens/Tend';
import { WeatherCheck } from './screens/WeatherCheck';
import { acceptCelebration, applySafetyEvent, boot, useApp } from './state/store';

const TABS: Tab[] = [
  { id: 'home', label: 'Home', glyph: 'home' },
  { id: 'journey', label: 'Journey', glyph: 'journey' },
  { id: 'breathe', label: 'Breathe', glyph: 'breathe' },
  { id: 'shop', label: 'Shop', glyph: 'chest' },
  { id: 'more', label: 'More', glyph: 'more' },
];

type Route = 'tabs' | 'tend' | 'weather' | 'screening';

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

  // Crisis mode replaces the entire app. Nothing else renders.
  if (app.safety && isCrisisLevel(app.safety.level)) return <Crisis />;

  if (route === 'weather') {
    return <WeatherCheck onDone={() => setRoute('tabs')} onBack={() => setRoute('tabs')} />;
  }
  if (route === 'tend') {
    return <Tend onExit={() => setRoute('tabs')} />;
  }
  if (route === 'screening') {
    return <Screening onDone={() => setRoute('tabs')} />;
  }

  const offerScreening = app.safety ? shouldOfferScreening(app.safety) : false;

  return (
    <div class="app">
      <main class="app__main">
        {tab === 'home' && <Home onTend={() => setRoute('tend')} onWeather={() => setRoute('weather')} />}
        {tab === 'journey' && <Journey />}
        {tab === 'breathe' && <Breathe />}
        {tab === 'shop' && <Shop />}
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
