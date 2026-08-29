# Clinical safety

Glow Guide is a supportive companion, not a medical app. It cannot diagnose, cannot treat, and cannot get help to anyone. Everything below exists to make sure it knows that, and hands over cleanly when it should.

## Two separate systems

The most important design decision in this document is that **daily weather and clinical screening are different things and never touch**.

| | Daily weather | Screening |
|---|---|---|
| What it is | An informal note of the day | PHQ-2, escalating to PHQ-9 |
| How often | Whenever she likes | At most once a fortnight, offered not demanded |
| Stored in | `weather` table | `screenings` table |
| Can trigger | A nudge toward screening after a long run of hard days | A safety level directly |
| Framing | "How's your heart right now?" | "A few set questions. Not a test." |

They live in separate tables so that no future feature can accidentally treat a bad Tuesday as a clinical signal.

## The state machine

`src/safety/machine.ts`. Six levels:

```
normal → watch → check-in-recommended → elevated-concern → human-support → urgent
```

Two rules govern every transition:

1. **Escalation is immediate.** Any signal warranting a higher level applies at once, on the same tick.
2. **De-escalation is slow, partial, and never automatic.** A better screening steps down exactly one level. A quiet period steps down one level, and only after the required number of days at that level (14 at `watch`, up to 60 at `urgent`). Self-report can soften the lower levels but **cannot leave crisis mode** — that is exactly the moment where an app should not take her word for it.

Partner risk holds a crisis level regardless of quiet periods, until it is explicitly cleared.

## Crisis mode

The top two levels are crisis mode. `app.tsx` intercepts before anything else renders.

**She can always leave.** Trapping someone on a screen against their will is its own harm, so the crisis screen always carries an "I don't need this right now" option, confirmed with one lightweight tap. It steps the safety level down exactly one notch — from `urgent` that lands on `human-support`, which is still crisis mode, so leaving from the top level takes two deliberate exits rather than one. This is logged as a self-exit, not treated as a clinical resolution, and it never removes access to help: the same resource list stays reachable from Settings ("See crisis resources") at every safety level, not only during a crisis.

In crisis mode:

- The entire game presentation is gone. No guide, no coins, no gems, no stars, no illustration, no celebration, no quests.
- The economy is switched off at source in `calculateReward()`, which returns zeros with `suppressedByCrisis: true`. Nothing can award currency, including milestones and birthdays.
- The screen deliberately leaves the design language: system font, white background, near-black text, one high-contrast action colour. It looks like a different application because in that moment it is one.
- Region-appropriate crisis numbers are shown first, as large tappable `tel:` links, followed by any trusted contacts the user saved herself.
- A plain statement that Glow Guide is not a medical service and cannot get help to her.

## Screening

**PHQ-2** is the gate: two items, each scored 0–3. A total of 3 or more opens the full instrument, with an explanation of why.

**PHQ-9** is nine items, scored against the standard bands: 5+ `watch`, 10+ `check-in-recommended`, 15+ `elevated-concern`, 20+ `human-support`.

**Item 9 routes independently of the total.** Any non-zero answer to the self-harm item goes straight to `human-support`; the top answer goes straight to `urgent`. A woman who scores 1 overall but answers item 9 gets the same handover as one who scores 25. This is tested explicitly.

Nothing is saved until the instrument is finished, and stopping partway is offered on every question with no consequence.

## Text signals

Free-text notes are scanned by `scanText()` against patterns for four categories: thoughts of self-harm, intrusive thoughts about the baby, signs needing same-day assessment, and fear of a partner. A match escalates the machine immediately.

This is a blunt instrument and it is meant to be. It is tuned to over-trigger rather than under-trigger, because the cost of an unnecessary crisis screen is a mildly annoying interruption, and the cost of a missed one is not comparable.

## Partner safety

If a user indicates fear or coercion:

- `partnerContentEnabled` is set to false, and every quest tagged `requiresPartner` disappears from the suggestion engine. This is enforced in `isEligible()` and tested.
- The `us` need tile disappears from the picker.
- The "Partner" tag disappears from the underneath-tags list on the weather check.
- The safety level goes to `human-support` and support information is shown, worded so that it does not require her to have decided anything or to have proof.

She can also switch partner content off herself in Settings, quietly, without triggering anything.

## The mojo module and clinical boundaries

The adult wellness module is off by default and switched on manually. Its content rewards communication, comfort, boundaries and self-regard. It never rewards intercourse, orgasm, frequency, or a partner's satisfaction — there is a test asserting that none of those words appear in any of its content. Any report of pain routes to a clinician rather than being gamified through, because pain after birth is common, treatable, and not something to push past.

### Sexy Time

Sexy Time is an extension of the mojo module, not a separate system — same opt-in flag, same reward rules, same safety posture. It adds one mechanism on top: a one-time preference checklist (`intimacyPreferenceItems.ts`) that lets a mother mark any activity category yes, curious, maybe, no, or skip.

A **"no" is absolute**. `game/suggest.ts` reads it as a hard filter, not a scoring input: any activity tagged with an excluded category is removed from every future suggestion, silently, with no re-asking, and with no way for scoring or novelty bonuses to bring it back. This is covered directly by tests in `tests/intimacy.test.ts`, including a test that a "no" survives across repeated re-draws ("give me something else") in the same sitting.

A "maybe" or a past "curious" is never treated as consent to anything — it only ever nudges what gets *suggested*, never what happens. The app has no way to know or record what actually occurs between two people; it only offers, and only offers things that haven't been explicitly ruled out.

A handful of activities are gated behind `unlockCost` — opened once with already-earned coins or gems, exactly like a shop item. This is never real money, never a way to "earn" intimacy, and is filtered by the same suggestion engine as everything else: an unopened activity simply never appears until it's owned.

## What is deliberately absent

- No diagnosis, ever, in any wording.
- No risk score shown to the user.
- No comparison to other users or to a norm.
- No advice about medication.
- No promise of confidentiality or anonymity beyond the factual statement that data stays on the device.
- No claim that any helpline will or will not involve emergency services — that varies by circumstance and country, and stating otherwise could cost someone their trust at the worst possible moment.
