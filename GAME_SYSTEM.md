# Game system

## The one rule

**Participation is rewarded. Outcomes are not.**

Everything else follows from that. `src/game/rewards.ts` is short on purpose, and every line of it is tested.

## Currencies

| | Earned by | Spent on | Can go down? |
|---|---|---|---|
| **Coins** | Every honest interaction | Garden, sky, accessories, insight cards | Only by spending |
| **Gems** | Milestones and harder quests | Crystals, chests | Only by spending |
| **Stars** | One per check-in, always | Nothing. They are the record. | **Never** |

Stars are the constellation. They are never spent, never lost, and survive a rewards reset — the one thing "Reset rewards" deliberately does not clear, because they were earned.

## What a reward does not depend on

- Mood. It is not an input to `calculateReward()` at all; the function has no parameter for it.
- Completion. "Nothing in me today" pays the same participation reward as a skip or a small completed quest, and awards the same star.
- Consistency. There is no streak anywhere in the codebase. Gaps cost nothing and reset nothing.
- The baby. No baby milestone awards anything. The mother's progress is not the child's development.
- Sexual activity, productivity, or being pleasant.

## The taper

The anti-engagement valve. After four rewarded interactions in a day the payout falls linearly, reaching zero at seven. At that point the guide says, in her own voice, *"You've done enough here today. Go live the rest."*

She can keep using the app. It simply stops paying her to.

Most apps escalate rewards to extend a session. This one does the opposite, and does it out loud.

## Progression

Cumulative and one-directional. Every metric in `computeMetrics()` can only rise:

- **stars** — check-ins
- **attempts** — everything tried, skipped or declined
- **asks** — times she asked another human for something, which is the hardest thing the app asks of anyone and is weighted accordingly
- **honest-days** — days she logged weather at all
- **learned** — reflections answered
- **hard-days-shown-up** — distinct heavy or stormy days on which she did something anyway

Milestones fire off these metrics, grant once, and are recorded in the memory book.

### The constellation

One permanent star per check-in, positioned on a golden-angle spiral where **each star's position depends only on its own index**. Adding tonight's star cannot move any star already there. Tonight's sky always contains last night's sky, exactly. There is a test for this.

## Chests

Chests exist. Casino mechanics do not.

- Bought with earned gems only. Nothing in the app can be bought with money; there is no payment code and no place to put any.
- Always give something. If she already owns everything in the pool, the chest pays double coins instead of coming up empty.
- No timers, no countdowns, no daily limits, no "opens in 4h".
- No near-miss animation, no spinning reel, no rarity reveal sequence.
- No purchasable keys, no premium currency, no ads, no ad-for-reward.

## Collection & Summon

A separate, opt-in-adjacent progression layer sitting next to the calm garden shop rather than replacing it — its own visual world (purple/gold/parchment, see `ART_BIBLE.md`), its own screens, and, deliberately, its own set of rules that are stricter than the shop's in one specific way: **this is the one place in the app with genuine weighted-random reward**, and it is treated with corresponding care.

- **Currency**: gems only (`PULL_COST`, `game/gacha.ts`), never coins, never real money — there is no payment code anywhere in this app and this feature does not add any.
- **Odds**: fixed weights (common 60 / rare 28 / epic 10 / legendary 2, summing to exactly 100, tested) never change based on spend, streak, or anything else.
- **Pity**: a running counter (`PITY_THRESHOLD = 20`) forces a floor of epic-or-better after twenty pulls without one — bounding the worst-case losing streak without touching the odds on any pull below that threshold. Tested directly.
- **No dead pulls**: a duplicate always converts to coins on the spot (`DUPLICATE_REFUND`), scaled by rarity. A pull is never worth nothing.
- **Crisis gate**: `pullCard()` calls the exact same `isCrisis()` function that already zeroes the rest of the reward economy in crisis mode — not a parallel rule written for this feature, the same one, checked first, before currency is even spent.
- **No completion pressure**: the Collection screen deliberately has no "N of 32" counter anywhere on it. Collecting is a byproduct of pulling, never a target being chased.

This mechanic exists by deliberate choice, not oversight: an earlier draft of this feature used a fully deterministic reveal specifically to avoid variable-ratio reinforcement, the reward schedule behind compulsive-checking behavior. It was changed to weighted-random at the explicit, informed request of the two people this build is for — not shipped by default, and worth re-reviewing before this build is ever used by anyone else.

## The suggestion engine

`src/game/suggest.ts` filters, then softly scores.

**Filters (hard).** Need tag, postpartum stage, energy ceiling, time available, partner availability and safety, mojo opt-in, and retirement.

**Retirement** is the important one. If she ever answers "Made it worse" to a quest, that quest never appears again. She was clear; the app does not ask twice.

**Scoring (soft).** Things she said helped rank up. Things attempted in the last few days rank down so the same suggestion is not offered daily. Options fitting the time she actually has rank up. A small random term keeps repeat visits from feeling mechanical. Scoring only orders results — it never gates content.

**The energy ceiling** comes from today's weather. Stormy or flat caps every suggestion at the gentlest tier. Hard days get smaller quests, never fewer rewards.

## The "Give me a win" ladder

Four rungs: 30 seconds, 2 minutes, 5 minutes, and *"Nothing in me today"*.

The last rung is the point of the whole feature. Choosing it records an attempt, awards the participation reward and a star, and the guide replies: *"Okay. Then today's quest is not doing a quest."*

## Reflection

After a completed quest, one question: *"Did that give you anything?"* — Yes / A little / Not really / Made it worse / Rather not say.

The answer changes nothing about the reward. It feeds the suggestion engine and the insight rules, which is how "What helps me" gets built out of her own evidence rather than generic advice.
