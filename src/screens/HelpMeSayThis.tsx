import { useState } from 'preact/hooks';
import { Button, Card, Screen } from '../components/ui';
import { buildSentence, SENTENCE_BUILDER_FIELDS } from '../content/communicationTools';
import { logEvent } from '../state/store';

/**
 * Builds a sentence from four blanks and hands it back, editable. Nothing here is
 * saved or sent anywhere — this is scratch paper, not a message log.
 */
export function HelpMeSayThis({ onDone }: { onDone: () => void }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [edited, setEdited] = useState<string | null>(null);
  const [loggedThisVisit, setLoggedThisVisit] = useState(false);

  const draft = buildSentence(values);

  function set(id: string, v: string) {
    setValues((prev) => ({ ...prev, [id]: v }));
    setEdited(null);
  }

  async function reveal() {
    if (!loggedThisVisit) {
      setLoggedThisVisit(true);
      await logEvent('communication-help-me-say-this');
    }
    setEdited(draft);
  }

  return (
    <Screen title="Help me say this" onBack={onDone}>
      <Card tone="soft">
        <p class="fine">
          Fill in what fits. Nothing here is saved or sent — it's just a way to find the sentence before
          you need it.
        </p>
      </Card>

      <div class="stack">
        {SENTENCE_BUILDER_FIELDS.map((f) => (
          <label key={f.id} class="field">
            <span>{f.prompt}</span>
            <textarea
              rows={2}
              placeholder={f.placeholder}
              value={values[f.id] ?? ''}
              onInput={(e) => set(f.id, (e.target as HTMLTextAreaElement).value)}
            />
          </label>
        ))}
      </div>

      <Button full onClick={reveal} disabled={!draft}>
        Put it together
      </Button>

      {edited !== null && (
        <Card tone="warm">
          <h2 class="h-sm">Your sentence</h2>
          <textarea
            rows={4}
            value={edited}
            onInput={(e) => setEdited((e.target as HTMLTextAreaElement).value)}
          />
          <p class="fine">Edit it however you like — this is yours, not a script.</p>
        </Card>
      )}
    </Screen>
  );
}
