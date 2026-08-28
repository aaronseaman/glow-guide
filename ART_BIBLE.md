# Art bible

## Direction

Cute, bold, minimal, vibrant, empathetic. Violet-forward. Storybook warmth with modern East-Asian mobile-game craft. Soft cel-shading, bold silhouettes, minimal interior detail, nothing sharp.

The supplied reference boards are the **visual language**, not the content. Nothing in Glow Guide copies a character, pose or composition from them. Every asset is original.

## Colour

| Token | Hex | Used for |
|---|---|---|
| `--violet-700` | `#5B3FA8` | Deep accents, night skies, crisis-free depth |
| `--violet-600` | `#7355C7` | Primary actions, the default accent |
| `--violet-400` | `#A98BE0` | Secondary shapes, cushions, grips |
| `--violet-200` | `#D9C9F5` | Inactive tracks, dots |
| `--violet-050` | `#F1EAFE` | Soft surfaces, glyph tiles |
| `--pink-400` | `#F4879D` | The "Us" family, blush |
| `--gold-400` | `#F5C13D` | Secondary buttons, lantern light, coins |
| `--blue-400` | `#3F8FDE` | The "Mind" family, daytime sky |
| `--cream-200` | `#F6E7CE` | The "Baby" family, warm neutrals |
| `--leaf-500` | `#6FA85B` | Confirmation, growth, foliage |
| `--ink-900` | `#2B2340` | Text |
| `--bg` | `#FBF7FF` | App background |

Crisis mode uses none of these. It runs on `#FFFFFF`, `#1A1A1A` and a single utility blue `#17415C`, deliberately outside the product's language.

Four accent themes are offered in settings — Dawn, Blossom, Meadow, Tide. Only the accent family moves; surfaces and text never change.

## Type

`ui-rounded` first in the stack, which resolves to SF Pro Rounded on iOS. This is the "Friendly Rounded" of the boards, it ships with the device, and it costs zero bytes and zero network requests — which matters for an app that makes no network requests. Fallbacks: Hiragino Maru Gothic ProN, Varela Round, Nunito, system-ui.

Scale runs `0.8125rem` to `2.25rem` across six steps. Headlines are 700 weight with `-0.02em` tracking. Body is 400/500 at 1.5 line height. Form inputs are pinned to 16px so iOS does not zoom on focus.

A "Larger text" setting scales the root to 1.125rem.

## No emoji

There is no emoji anywhere in Glow Guide — not in the UI, not in content, not in dialogue. Every functional mark is a hand-drawn SVG in `src/icons/Glyph.tsx`: 30 glyphs, all in a 24×24 box, 1.7px stroke, round caps and joins, so they sit together as one family. Three are filled rather than stroked because they read better solid: `spark`, `star`, `moon`.

Everything larger than a glyph — characters, environments, items, badges, scenes — is generated art, produced from `ART_ASSET_PROMPTS.md`.

## Shape language

Rounded squares and soft petals. Corner radii: 10px for small chips, 16px for fields, 22px for cards, 28px for sheets and the world frame, full pill for buttons. Nothing in the app has a square corner.

Shadows are soft, violet-tinted and low-opacity — `0 2px 10px rgba(66,40,120,0.07)` at rest, doubling for lifted elements. No hard drop shadows, no borders as decoration.

## Motion

Two durations: 140ms for taps, 320ms for anything entering. Easing is `cubic-bezier(0.22, 0.61, 0.36, 1)` everywhere.

The breathing ring is the only long animation, and its timings are the exercise itself — 4s in, 2s hold, 6s out. `prefers-reduced-motion` and the in-app "Reduce motion" setting both disable all animation.

Nothing pulses to attract attention. Nothing bounces to demand a tap.

## Illustration rules

- **Faces.** No human faces, ever. No baby faces, ever. If a person appears she is a distant softly-lit silhouette or a pair of stylised hands.
- **Guides.** Five originals, each with a character canon paragraph reused verbatim across all six of their poses. The canon is the contract; drift from it is the main failure mode.
- **Celebration.** Warm and quiet. No confetti cannons, no fireworks, no balloons, no streamers, no numerals.
- **Badges.** Keepsakes, not trophies. No ribbons, laurels, medals, tiers or ranks.
- **Rewards.** Handmade gifts, not casino prizes. No bursting rays, no chrome, no flashing.
- **Weather.** The heavy and stormy icons must read as held, never as a warning. Lightning is warm gold with soft corners.

## Production pipeline

1. Master artwork generated as high-quality PNG from the prompts in `ART_ASSET_PROMPTS.md`.
2. Converted to WebP at quality 88 with alpha preserved, into `public/art/`.
3. Icons and splash screens resized into `public/icons/`.
4. SVG is used only for the functional glyph set, never for illustration.

Masters are kept outside the repository in `art-master/`. The repository ships only the WebP files it serves.

## The placeholder

Any missing asset renders as a soft violet gradient tile showing its own asset id. This is a feature: the app is complete and testable before a single image exists, and the placeholder tells you exactly which filename it is waiting for.
