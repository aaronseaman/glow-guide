# Content model

Nothing user-facing is hardcoded in a component. Every string, quest, threshold and resource lives in `src/content/` as typed data, versioned with the repository.

## Datasets

| File | Holds | Notes |
|---|---|---|
| `needs.ts` | The six needs plus optional fun; underneath-tags | Partner-related tags flagged for suppression |
| `quests.ts` | The `Quest` type and 30 core quests | The shared shape for every quest kind |
| `cbtExperiments.ts` | 10 single-day behavioural experiments | Framed as things to try once, never homework |
| `babyActivities.ts` | 10 being-with activities | Never scored, never developmental targets |
| `relationshipQuests.ts` | 10 partner quests | All flagged `requiresPartner` |
| `mojoQuests.ts` | The 9-stage ladder and 9 quests | All flagged `requiresOptIn: 'mojo'` |
| `intimacyPreferenceItems.ts` | Sexy Time's yes/curious/maybe/no/skip checklist, 24 items across 6 categories | A "no" is permanent; see `excludedItemIds()` |
| `intimacyActivities.ts` | 14 Sexy Time activities extending the mojo pool | Tagged with `categoryTags`; some `unlockCost`-gated |
| `watchFor.ts` | Condensed, renamed Four Horsemen (4 items) | Self-facing only; used on the Breathe screen |
| `guides.ts` | 5 guides and the dialogue book | Shared meanings, per-guide flavour |
| `milestones.ts` | 9 mother-focused milestones | Keyed to progress metrics |
| `celebrations.ts` | Birthday, month-mark, return, season | Templated with `{name}`, `{age}`, `{guide}` |
| `safetyRules.ts` | PHQ-2/PHQ-9, text signals, crisis resources by region | See CLINICAL_SAFETY.md |
| `insightRules.ts` | 5 rules building "What helps me" | Each has a minimum evidence threshold |
| `carePreferences.ts` | Tone, pace, focus | Shapes suggestions, never scores her |
| `motherTimeline.ts` | 4 postpartum phases | Deliberately vaguer than the baby's |
| `childTimeline.ts` | 11 developmental windows | Wide ranges, framed so being outside one is normal |

## The Quest shape

```ts
interface Quest {
  id: string;
  title: string;
  description: string;          // 1–2 sentences, second person, no cheerleading
  minutes: number;              // honest upper bound; 0.5 means half a minute
  needTags: NeedId[];
  stage: PostpartumStage[];     // 'any' means all stages
  energy: 'lowest' | 'low' | 'medium';
  kind: 'core' | 'cbt' | 'baby' | 'relationship' | 'mojo' | 'fun';
  reward: { coins: number; gems?: number };
  followup?: string;            // replaces the generic reflection question
  requiresPartner?: boolean;    // suppressed when partner safety is flagged
  requiresOptIn?: 'mojo';       // hidden until switched on in Settings
}
```

All five quest datasets use this one type, and `ALL_QUESTS` in `game/suggest.ts` is their concatenation. Adding a category means adding a file and one line to that array.

## Writing rules

These are enforced by review and, where testable, by `tests/content.test.ts`.

- **Second person, present tense.** "Drink a full glass of water", not "The user should hydrate."
- **No exclamation marks.** Not one, anywhere in the content directory.
- **No cheerleading.** "You did that. It's written down now" — not "Amazing work, superstar!"
- **Honest durations.** If it takes five minutes, it says five minutes. A quest that lies about its cost is not a small quest.
- **Permission, not instruction.** Every offer includes a way out that is not framed as failure.
- **Name the hard thing.** Quests about resentment, guilt, rupture and asking for help are the ones that matter most, and they are written plainly rather than euphemistically.
- **Never reward what the app should not measure.** Nothing may reward mood, sexual activity, frequency, baby milestones, or productivity.

## Dialogue

`guides.ts` holds a `SHARED` dialogue book keyed by moment (`greeting-morning`, `nothing-in-me`, `made-it-worse`, `crisis-handoff`, and so on) plus per-guide overrides. `say(guideId, key, seed)` falls back to shared when a guide has no override.

Guides differ in flavour and never in meaning. Every one of them says the same thing when a mother has nothing left; only the wording changes. This is why the dialogue is a keyed book rather than five separate scripts.

## Insight rules

Each rule declares `minEvidence` — a number of answered reflections below which it will not fire — and returns a sentence or null. Every insight is phrased as an observation she can reject, and the UI gives her a "That's not right" button that dismisses it permanently.

Insights are built only from her own reflections. The app never tells her what generally helps new mothers; it tells her what has helped her.

## Adding content

1. Add the entry to the right dataset file.
2. Run `npm test` — the integrity tests catch duplicate ids, missing need tags, zero-length stage arrays and negative rewards.
3. If it needs art, add the asset id to `ART_ASSET_MANIFEST.md` and write a prompt in `ART_ASSET_PROMPTS.md`.
