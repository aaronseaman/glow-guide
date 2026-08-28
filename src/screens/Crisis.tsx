import { useState } from 'preact/hooks';
import { crisisResources, PARTNER_SUPPORT_NOTE } from '../content/safetyRules';
import { LEVEL_COPY } from '../safety/machine';
import { applySafetyEvent, useApp } from '../state/store';

/**
 * Crisis mode. Every piece of game presentation is gone: no guide, no coins, no colour
 * from the play palette, no illustration, no celebration. Plain type, big targets, and
 * the phone numbers first. This screen deliberately looks like a different application,
 * because in this moment it is one.
 *
 * The person can always leave. Trapping someone on a screen against their will is its
 * own harm, so "I don't need this right now" is always present and always works. It
 * steps the safety level down by exactly one notch rather than dismissing the whole
 * thing outright — from 'urgent' that lands on 'human-support', which still shows this
 * screen, so a second deliberate tap is needed to reach the ordinary app. This is
 * logged as a self-exit, not treated as a resolution, and it never removes the option
 * to get support: the same resource list stays one tap away from Settings afterwards.
 */
export function Crisis() {
  const { safety, settings } = useApp();
  const [confirmingExit, setConfirmingExit] = useState(false);
  if (!safety || !settings) return null;

  const copy = LEVEL_COPY[safety.level];
  const resources = crisisResources(settings.region);

  return (
    <div class="crisis">
      <div class="crisis__inner">
        <h1>{copy.title}</h1>
        <p class="crisis__lede">{copy.body}</p>

        <ul class="crisis__list">
          {resources.map((r) => (
            <li key={r.name}>
              <div class="crisis__name">{r.name}</div>
              <div class="crisis__detail">{r.detail}</div>
              {r.action && (
                <a class="crisis__action" href={r.action}>
                  {r.actionLabel ?? 'Call'}
                </a>
              )}
            </li>
          ))}
        </ul>

        {settings.crisisContacts.length > 0 && (
          <>
            <h2>People you told me about</h2>
            <ul class="crisis__list">
              {settings.crisisContacts.map((c) => (
                <li key={c.id}>
                  <div class="crisis__name">{c.name}</div>
                  <a class="crisis__action" href={`tel:${c.phone}`}>
                    Call {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}

        {safety.partnerRisk && <p class="crisis__note">{PARTNER_SUPPORT_NOTE}</p>}

        <p class="crisis__note">
          Glow Guide is not a medical service and cannot get help to you. If you are in danger, call your
          local emergency number.
        </p>

        <button
          class="crisis__secondary"
          onClick={() => applySafetyEvent({ type: 'resources-acknowledged', at: Date.now() })}
        >
          I have these written down
        </button>

        <p class="crisis__fine">
          The rest of the app is paused for now. It comes back once you have talked to someone, after a
          settled stretch, or if you tell me you don't need this right now.
        </p>

        <div class="crisis__exit">
          {!confirmingExit ? (
            <button class="crisis__exit-link" onClick={() => setConfirmingExit(true)}>
              I don't need this right now
            </button>
          ) : (
            <div class="crisis__exit-confirm">
              <p class="crisis__note">
                You can always come back to this screen — there's a link to these same numbers in Settings.
                Leave for now?
              </p>
              <div class="crisis__exit-actions">
                <button
                  class="crisis__exit-confirm-btn"
                  onClick={() => applySafetyEvent({ type: 'user-exits-crisis' })}
                >
                  Yes, take me back
                </button>
                <button class="crisis__exit-cancel-btn" onClick={() => setConfirmingExit(false)}>
                  Stay here
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
