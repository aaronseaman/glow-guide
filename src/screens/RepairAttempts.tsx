import { Card, Screen } from '../components/ui';
import { REPAIR_ATTEMPTS } from '../content/communicationTools';
import { logEvent } from '../state/store';

/** Quick phrases to interrupt an escalating moment. Tapping one just logs that it was
 *  looked at — this is a reference card, not a checklist to complete. */
export function RepairAttempts({ onDone }: { onDone: () => void }) {
  return (
    <Screen title="Repair attempts" onBack={onDone}>
      <Card tone="soft">
        <p class="fine">Short phrases meant to interrupt a moment, not resolve it. Tap one to read it larger.</p>
      </Card>
      <div class="stack">
        {REPAIR_ATTEMPTS.map((r) => (
          <button
            key={r.id}
            class="repair-card"
            onClick={() => void logEvent('communication-repair-attempt-used')}
          >
            {r.text}
          </button>
        ))}
      </div>
    </Screen>
  );
}
