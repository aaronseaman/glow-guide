import { useState } from 'preact/hooks';
import { Button, Card } from '../components/ui';
import { unlockWithPin } from '../state/store';

/**
 * A privacy screen, not a security boundary — see safety/pin.ts for the honest
 * limits of what this actually protects. It exists so picking up a shared phone
 * doesn't land straight in Sexy Time or a screening history.
 */
export function PinLock() {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);

  async function submit() {
    setChecking(true);
    setError('');
    const ok = await unlockWithPin(pin);
    setChecking(false);
    if (!ok) {
      setError('That\u2019s not it.');
      setPin('');
    }
  }

  return (
    <div class="pin-lock">
      <Card tone="soft">
        <h1 class="prompt">Enter your PIN</h1>
        <p class="fine centre">Just for you two.</p>
      </Card>
      <input
        class="pin-lock__input"
        type="password"
        inputMode="numeric"
        autocomplete="off"
        maxLength={8}
        value={pin}
        onInput={(e) => setPin((e.target as HTMLInputElement).value.replace(/\D/g, ''))}
        onKeyDown={(e) => e.key === 'Enter' && submit()}
        aria-label="PIN"
        autoFocus
      />
      {error && <p class="error centre">{error}</p>}
      <Button full disabled={pin.length < 4 || checking} onClick={submit}>
        Unlock
      </Button>
    </div>
  );
}
