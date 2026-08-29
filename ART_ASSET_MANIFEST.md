# Art asset manifest

Every asset the app can load, its id, its output size, and whether it is currently referenced by code.

**How ids resolve.** `<Art id="foo" />` loads `public/art/foo.webp`. If that file is missing, a violet placeholder renders with `foo` written on it. The prompt that produces each file, and the exact PNG filename to save it as, are in [ART_ASSET_PROMPTS.md](./ART_ASSET_PROMPTS.md).

**Status key** — `required`: referenced by code today. `queued`: authored in the prompt file, not yet placed in a screen. `system`: not loaded through `<Art>`; read directly by the browser or the manifest.

---

## Guides — 30 files

Six poses for each of five guides. Replace `{guide}` with `guide-maple`, `guide-clover`, `guide-juniper`, `guide-moss`, `guide-sora`.

| Asset id | Size | Status | Used in |
|---|---|---|---|
| `{guide}-idle-front` | 1024² | required | Guide selection board, speech bubbles |
| `{guide}-idle-three-quarter` | 1024² | required | Home world |
| `{guide}-listening` | 1024² | required | Weather check-in, win ladder |
| `{guide}-breathing` | 1024² | required | Breathe screen, active quest |
| `{guide}-proud` | 1024² | required | Quest completion |
| `{guide}-celebrating` | 1024² | required | Celebration overlay |

---

## Environments — 5 files

| Asset id | Size | Status | Used in |
|---|---|---|---|
| `world-home-morning` | 1536 × 1024 | required | Home, 05:00–11:59 |
| `world-home-afternoon` | 1536 × 1024 | required | Home, 12:00–17:59 |
| `world-home-evening` | 1536 × 1024 | required | Home, 18:00–21:59 |
| `world-home-night` | 1536 × 1024 | required | Home, 22:00–04:59 |
| `guide-board-bg` | 1024 × 1536 | queued | Guide selection background |

---

## Intro storyboard — 6 files

| Asset id | Size | Status | Used in |
|---|---|---|---|
| `intro-page-1` | 1024 × 1536 | required | Onboarding welcome |
| `intro-page-2` … `intro-page-6` | 1024 × 1536 | queued | Extended intro sequence |

---

## Weather — 5 files

| Asset id | Size | Status |
|---|---|---|
| `weather-bright` | 512² | required |
| `weather-soft` | 512² | required |
| `weather-heavy` | 512² | required |
| `weather-stormy` | 512² | required |
| `weather-numb` | 512² | required |

---

## Economy — 7 files

| Asset id | Size | Status | Note |
|---|---|---|---|
| `econ-chest-small` | 512² | required | Shop |
| `econ-chest-large` | 512² | required | Shop |
| `econ-coin` | 512² | queued | The purse currently uses the `coin` SVG glyph |
| `econ-gem` | 512² | queued | The purse currently uses the `gem` SVG glyph |
| `econ-star` | 512² | queued | The constellation is drawn as SVG |
| `econ-sparkles` | 512² | queued | Decorative overlay |
| `econ-gift` | 512² | queued | Milestone gift moments |

---

## World unlocks — 18 files

All `required` — every one appears in the shop.

| Asset id | Size | Category |
|---|---|---|
| `world-garden-primroses` | 768² | Garden |
| `world-garden-fern` | 768² | Garden |
| `world-garden-pond` | 768² | Garden |
| `world-garden-lanterns` | 768² | Garden |
| `world-garden-blossom` | 768² | Garden |
| `world-sky-dawn` | 1024 × 512 | Sky |
| `world-sky-rain` | 1024 × 512 | Sky |
| `world-sky-night` | 1024 × 512 | Sky |
| `world-sky-aurora` | 1024 × 512 | Sky |
| `world-crystal-amethyst` | 768² | Crystal |
| `world-crystal-rose` | 768² | Crystal |
| `world-crystal-clear` | 768² | Crystal |
| `world-acc-scarf` | 768² | Accessory |
| `world-acc-satchel` | 768² | Accessory |
| `world-acc-crown` | 768² | Accessory |
| `world-acc-lantern` | 768² | Accessory |
| `world-insight-card` | 768² | Insight |
| `world-insight-hard` | 768² | Insight |

---

## Story — 3 files

| Asset id | Size | Status |
|---|---|---|
| `story-ch1` | 1024 × 576 | required |
| `story-ch2` | 1024 × 576 | required |
| `story-ch3` | 1024 × 576 | required |

---

## Milestone badges — 9 files

All `required`. Shown in the Journey screen and written into the memory book when earned.

`milestone-first-star` · `milestone-ten-stars` · `milestone-fifty-stars` · `milestone-first-ask` · `milestone-five-asks` · `milestone-honest-ten` · `milestone-showed-up-hard` · `milestone-learned-five` · `milestone-hundred` — all 512².

---

## Celebration scenes — 5 files

All `required`. Shown once, in the celebration sheet.

`celebration-mother-birthday` · `celebration-child-birthday` · `celebration-month-mark` · `celebration-return` · `celebration-season-spring` — all 1024².

---

## Icons and splash — 10 files

These live in `public/icons/` as PNG, not WebP, and are `system` status — referenced from `index.html` and `manifest.webmanifest`.

| File | Size | Referenced by |
|---|---|---|
| `icon-192.png` | 192² | Web manifest |
| `icon-512.png` | 512² | Web manifest |
| `icon-maskable-512.png` | 512² | Web manifest, maskable purpose |
| `apple-touch-icon-180.png` | 180² | iOS home screen |
| `icon-32.png` | 32² | Browser tab |
| `splash-1290x2796.png` | 1290 × 2796 | iPhone 15/16 Pro Max |
| `splash-1179x2556.png` | 1179 × 2556 | iPhone 15/16 Pro |
| `splash-1170x2532.png` | 1170 × 2532 | iPhone 12–14 |
| `splash-1125x2436.png` | 1125 × 2436 | iPhone X/XS/11 Pro |
| `splash-828x1792.png` | 828 × 1792 | iPhone XR/11 |

---

## Not generated art

The 30 UI glyphs in `src/icons/Glyph.tsx` are hand-drawn inline SVG and ship inside the JavaScript bundle. They are not in this manifest and never come from the image pipeline. There is no emoji anywhere in the product.

---

## Totals

| | Files |
|---|---|
| **Deployed today** (in `public/art/`) | **78** |
| Remaining from the original 88-illustration set | 10 |
| Collection/Summon module — active (rendered by real screens) | 13 |
| Collection/Summon module — queued (planned, not yet wired to a screen) | 16 |
| Icons and splash (from 2 masters) | 10 |
| **Grand total, whole app** | **127** |

The 10 core-app leftovers and the 2 icon/splash masters have prompts in `ART_ASSET_PROMPTS.md`. The full Collection/Summon set (29 files) is in `REMAINING_ASSET_PROMPTS.md`, along with a consolidated single-paste version of everything not yet deployed. See that file for the current, authoritative "what's missing" list — it's derived directly from what the code actually references, not from this document's original plan.
