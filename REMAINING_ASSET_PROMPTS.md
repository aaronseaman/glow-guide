# REMAINING_ASSET_PROMPTS.md

Everything not yet generated, in one file. As of this write-up, only the **first 78 illustrations** from `ART_ASSET_PROMPTS.md` have been generated and deployed (all 5 guides' 6 poses, the intro storyboard, home environments, weather icons, economy icons, garden/crystal/accessory items, 3 of 4 skies, 5 of 9 milestone badges, the 3 story chapters). Nothing from the Collection/Summon module and no app icons exist yet.

This file covers the rest: **10 leftover core-app assets, 29 Collection/Summon assets, and 10 app-icon/splash files** (from 2 masters) — **49 files from 41 prompt blocks.**

---

## How to use this

1. Start **one new ChatGPT conversation**. Attach the same reference image you used before (the "Art Style Template" fox-mage board).
2. Copy this whole file in as your first message, or work through it section by section if ChatGPT's context gets crowded — each prompt is self-contained either way.
3. Two different style blocks are used below, **deliberately, not by mistake**:
   - **CORE STYLE** — for anything that has to sit next to the 78 files already live in the app. Uses the original palette (`#5B3FA8` violet / `#F5C13D` gold / `#F6E7CE` cream) so nothing looks like it drifted.
   - **COLLECTION STYLE** — for the Collection/Summon screens only, which are deliberately their own visual world inside the app (see `GAME_SYSTEM.md`). Uses the reference image's own palette (`#4A2E7A` deep purple / `#D9A63E` gold / `#F2E4C8` parchment) much more literally, since that reference was made specifically for this module.
4. Save every file with the **exact filename** given — that's what the code looks for. Put them in `art-master/`, then run the conversion script in `ART_ASSET_PROMPTS.md` section 12 to produce the `.webp`/`.png` files for `public/art/` and `public/icons/`.

Everything is optional in the sense that the app runs fine without it — missing art shows a labelled violet placeholder. Nothing below is urgent; it's a backlog, not a blocker.

---

## CORE STYLE block

Use this for **Section 1** below only.

> Original handcrafted fantasy mobile-game illustration. Charming, cute, and expressive character and object design with hand-inked linework of varied thickness, simplified shapes, strong bold silhouettes. Vibrant, saturated color with deep violet #5B3FA8 and warm gold #F5C13D as the two structural accent colors, set against warm cream #F6E7CE. Glassy, faceted magical effects on crystal and gem elements. Warm, friendly, storybook-animation feel — charming, not childish; dimensional without photorealism. Subtle painted paper-grain texture. Polished, professional mobile-game UI asset quality. No text, no letters, no numbers, no watermark, no signature. This is original, non-derivative design: do not imitate, reference, or reproduce any existing game's, studio's, or franchise's specific characters, logos, or proprietary artwork — style only.

---

# Section 1 — 10 leftover core-app assets

These complete sets that are already partly deployed. Use the CORE STYLE block above for every one.

### 1.1 — `world-sky-aurora.png`

> [CORE STYLE block]
>
> TASK — A wide horizontal sky swatch: aurora. Deep violet night sky with sweeping ribbons of soft green and pink light, stars visible through them.
>
> PRODUCTION REQUIREMENTS — Landscape canvas, 1024 × 512. Transparent background is not required — this is a sky backdrop, full-bleed is fine. No text.
>
> SAVE AS — `world-sky-aurora.png`

### 1.2 — `milestone-honest-ten.png`

> [CORE STYLE block]
>
> TASK — Badge symbol: a small clear glass jar holding five folded paper notes in cream, blush and violet, softly lit. Centre this inside a soft-cornered rounded-square frame in pale violet #F1EAFE with a mid-violet #7355C7 border, matching the other milestone badges already deployed.
>
> PRODUCTION REQUIREMENTS — Transparent background. Square canvas, 512 × 512. No text, no numerals.
>
> SAVE AS — `milestone-honest-ten.png`

### 1.3 — `milestone-showed-up-hard.png`

> [CORE STYLE block]
>
> TASK — Badge symbol: a small warm gold lantern glowing steadily in the middle of falling rain and lavender-grey cloud. Same badge frame treatment as 1.2.
>
> PRODUCTION REQUIREMENTS — Transparent background. Square canvas, 512 × 512. No text, no numerals.
>
> SAVE AS — `milestone-showed-up-hard.png`

### 1.4 — `milestone-learned-five.png`

> [CORE STYLE block]
>
> TASK — Badge symbol: an open cream notebook with a small green seedling growing out of the centre of its pages. Same badge frame treatment as 1.2.
>
> PRODUCTION REQUIREMENTS — Transparent background. Square canvas, 512 × 512. No text, no numerals.
>
> SAVE AS — `milestone-learned-five.png`

### 1.5 — `milestone-hundred.png`

> [CORE STYLE block]
>
> TASK — Badge symbol: a tall stack of one hundred tiny smooth stones balanced into a gentle cairn, in cream, violet and grey. Same badge frame treatment as 1.2.
>
> PRODUCTION REQUIREMENTS — Transparent background. Square canvas, 512 × 512. No text, no numerals.
>
> SAVE AS — `milestone-hundred.png`

### 1.6 — `celebration-mother-birthday.png`

> [CORE STYLE block]
>
> TASK — A small round cake with soft cream frosting, blush pink piping and one lit gold candle, on a violet table, surrounded by a few floating gold sparkles and one sprig of blossom. No people, no faces, no balloons, no confetti cannons, no numerals on the candle.
>
> PRODUCTION REQUIREMENTS — Square canvas, 1024 × 1024. No text. Soft vignette, calm space at the top for a headline to sit over.
>
> SAVE AS — `celebration-mother-birthday.png`

### 1.7 — `celebration-child-birthday.png`

> [CORE STYLE block]
>
> TASK — A garden at golden hour with a low bunting of small cream and violet flags strung between two blossom branches, wildflowers below, warm light through the leaves. No people, no numerals.
>
> PRODUCTION REQUIREMENTS — Square canvas, 1024 × 1024. No text. Soft vignette, calm space at the top.
>
> SAVE AS — `celebration-child-birthday.png`

### 1.8 — `celebration-month-mark.png`

> [CORE STYLE block]
>
> TASK — A single stem in a small cream vase, with a soft ring of pale violet light behind it, and a scatter of tiny gold motes marking passing time.
>
> PRODUCTION REQUIREMENTS — Square canvas, 1024 × 1024. No text. Soft vignette, calm space at the top.
>
> SAVE AS — `celebration-month-mark.png`

### 1.9 — `celebration-return.png`

> [CORE STYLE block]
>
> TASK — A garden gate standing open onto a lit path, with the garden beyond in full bloom, warm gold light spilling through. Welcoming, unhurried, no people.
>
> PRODUCTION REQUIREMENTS — Square canvas, 1024 × 1024. No text. Soft vignette, calm space at the top.
>
> SAVE AS — `celebration-return.png`

### 1.10 — `celebration-season-spring.png`

> [CORE STYLE block]
>
> TASK — The home garden bursting into spring: blossom in full bloom, fresh green shoots, first wildflowers, clear pale sky, everything freshly coloured.
>
> PRODUCTION REQUIREMENTS — Square canvas, 1024 × 1024. No text. Soft vignette, calm space at the top.
>
> SAVE AS — `celebration-season-spring.png`

---

## COLLECTION STYLE block

Use this for **every prompt in Section 2** below.

> Original handcrafted fantasy mobile-game illustration. Charming, cute, and expressive character and object design with hand-inked linework of varied thickness, simplified shapes, strong bold silhouettes. Vibrant, saturated color with deep royal purple #4A2E7A and warm gold #D9A63E as the two structural accent colors, set against warm cream parchment #F2E4C8. Glassy, faceted magical effects on crystal and gem elements. Warm, friendly, storybook-animation feel — charming, not childish; dimensional without photorealism. Subtle painted paper-grain texture. Polished, professional mobile-game UI asset quality. No text, no letters, no numbers, no watermark, no signature. This is original, non-derivative design: do not imitate, reference, or reproduce any existing game's, studio's, or franchise's specific characters, logos, or proprietary artwork.

---

# Section 2 — Collection & Summon (29 files)

Split into two priority tiers. **2A is load-bearing** — these 13 files are what `Collection.tsx` and `Summon.tsx` actually render right now; without them those two screens are almost entirely placeholder tiles. **2B is queued** — planned, referenced in the data model (every card already has a `familySlot`, every activity a `rarity`), but no screen renders them yet. Generate 2A first.

## 2A — Active (13 files, generate these first)

### 2.1 — `gacha-bg-scene.png`

> [COLLECTION STYLE block]
>
> TASK — Atmospheric purple-to-cream gradient sky background, faint floating gold motes, distant out-of-focus fantasy rooftops/spires at the bottom edge only. Centre 70% must stay low-contrast/uncluttered — UI sits on top of it.
>
> PRODUCTION REQUIREMENTS — Landscape canvas, 1536 × 1024. No transparency needed (full-bleed backdrop). No characters, no text.
>
> SAVE AS — `gacha-bg-scene.png`

### 2.2–2.5 — Card frames (four files)

> [COLLECTION STYLE block]
>
> SET CONTEXT — Four rarity tiers of the same rectangular card-frame family, portrait 5:7 ratio. Each is a **hollow picture-frame shape**: bordered on the outside, fully transparent in the centre window so activity artwork composites in behind it via code, and fully transparent outside the outer edge too — only the border ring itself is opaque.
>
> TASK — Generate this frame: [see table]
>
> PRODUCTION REQUIREMENTS — Portrait canvas, 512 × 720 each. Border occupies roughly the outer 12% of the canvas on all sides. No text.

| TASK to paste | Save as |
|---|---|
| Clean, moderately thick gold-trimmed purple border, simple rounded corners, no extra ornament — the entry-level tier, solid and handsome, not sparse. | `card-frame-common.png` |
| Same frame family, add small faceted blue gems at each corner and a richer double-line gold trim. | `card-frame-rare.png` |
| Same frame family, add a purple-magenta faceted gem inset at top-centre, subtle glow just inside the gold trim, more elaborate corner filigree than rare. | `card-frame-epic.png` |
| Most elaborate in the family: full gold filigree with woven detail, a glowing gold gem inset at centre-top, small light-ray accents from the top corners. Keep the transparent centre window large enough that composited art underneath stays fully readable. | `card-frame-legendary.png` |

### 2.6 — `chest-closed.png`

> [COLLECTION STYLE block]
>
> TASK — A sturdy wooden treasure chest, closed, gold metal banding and corner fittings, a purple gem in the front clasp, on a small stone platform, three-quarter view, warm even lighting.
>
> PRODUCTION REQUIREMENTS — Square canvas, 640 × 640. Transparent background. Complete silhouette, 8% padding on all sides. No text.
>
> SAVE AS — `chest-closed.png`

### 2.7 — `chest-open.png`

> [COLLECTION STYLE block]
>
> TASK — The exact same chest as 2.6, lid fully open, warm golden light spilling up and out, a few loose gold sparkle motes above the opening. Interior is a bright warm glow with nothing visible inside — the revealed card composites on top separately in code. Same proportions, camera angle and scale as `chest-closed.png` so the two crossfade convincingly during the opening animation.
>
> PRODUCTION REQUIREMENTS — Square canvas, 640 × 640. Transparent background. No text.
>
> SAVE AS — `chest-open.png`

### 2.8 — `lock-padlock.png`

> [COLLECTION STYLE block]
>
> TASK — A simple, bold, rounded padlock icon in warm gold, hand-inked outline, centered — sits over a locked card.
>
> PRODUCTION REQUIREMENTS — Square canvas, 96 × 96. Transparent background. Centered, complete silhouette. No text.
>
> SAVE AS — `lock-padlock.png`

### 2.9 — `pity-meter-frame.png`

> [COLLECTION STYLE block]
>
> TASK — A slim horizontal progress-track frame: a rounded-rect gold-bordered channel with five small faceted-gem notches evenly spaced along its length, outline-only/unfilled. The track's interior stays transparent — the actual progress fill is added separately in code.
>
> PRODUCTION REQUIREMENTS — Landscape canvas, 600 × 60. Transparent background, including the track interior. No text.
>
> SAVE AS — `pity-meter-frame.png`

### 2.10 — `ribbon-banner-plain.png`

> [COLLECTION STYLE block]
>
> TASK — A small gold ribbon banner with two swallow-tail ends, angled as if pinned to a card corner, solid gold with a thin darker-gold outline and a subtle fold-shadow. Completely blank in the centre — the word "New" is added separately in code, never baked into the image.
>
> PRODUCTION REQUIREMENTS — Landscape canvas, 400 × 140. Transparent background. No text of any kind.
>
> SAVE AS — `ribbon-banner-plain.png`

### 2.11–2.13 — Reveal effects (three files)

> [COLLECTION STYLE block]
>
> SET CONTEXT — Three reveal-moment overlay effects, composited on top of a card at the instant it's revealed, increasing in intensity with rarity. Each must leave the middle third of the canvas clear enough that the card underneath stays fully readable.
>
> TASK — Generate this effect: [see table]
>
> PRODUCTION REQUIREMENTS — Transparent background. Square canvas, 640 × 640 each. No text.

| TASK to paste | Save as |
|---|---|
| Light scatter of small soft-white sparkle motes, subtle, unobtrusive. | `effect-sparkle-common.png` |
| Soft purple-magenta radial glow from the centre, plus a denser sparkle ring than the common effect. | `effect-glow-epic.png` |
| Dramatic gold particle burst radiating outward, bright light rays, dense sparkles, 2–3 trailing light streaks — the biggest, most celebratory of the three. | `effect-burst-legendary.png` |

---

## 2B — Queued (16 files, no screen renders these yet — generate whenever, no rush)

### 2.14 — `card-back.png`

> [COLLECTION STYLE block]
>
> TASK — A face-down collectible card back: solid deep purple #4A2E7A field, thin gold border matching the card-frame family, a small centred gold four-point-star-in-circle emblem, fully symmetrical.
>
> PRODUCTION REQUIREMENTS — Portrait canvas, 512 × 720. Solid — no transparency. No text.
>
> SAVE AS — `card-back.png`

### 2.15–2.18 — Rarity corner gems (four files)

> [COLLECTION STYLE block]
>
> SET CONTEXT — Four small corner-badge gems, one per card rarity, sharing one faceted teardrop-crystal silhouette so they read as a family, differing only in colour and glow intensity.
>
> TASK — Generate this gem: [see table]
>
> PRODUCTION REQUIREMENTS — Transparent background. Square canvas, 128 × 128 each. Same base shape across all four, centred, ~70% of frame. No text.

| TASK to paste | Save as |
|---|---|
| Soft green, matte, no glow. | `rarity-gem-common.png` |
| Clear blue, brighter facets, faint glow. | `rarity-gem-rare.png` |
| Purple-magenta, strong facets, visible glow. | `rarity-gem-epic.png` |
| Warm gold, brilliant facets, pronounced glow plus 2–3 small sparkles. | `rarity-gem-legendary.png` |

### 2.19 — `lock-scrim.png`

> [COLLECTION STYLE block]
>
> TASK — A soft, even dark-purple translucent tint shaped to match the card frame's rounded-rectangle silhouette exactly, slightly darker toward the edges — sits over a face-down card to show it's locked.
>
> PRODUCTION REQUIREMENTS — Portrait canvas, 512 × 720, matching the card frame proportions. Semi-transparent throughout (not fully opaque), fully transparent outside the card shape. No text.
>
> SAVE AS — `lock-scrim.png`

### 2.20 — `collection-empty-state.png`

> [COLLECTION STYLE block]
>
> TASK — A gentle, inviting illustration for an empty collection: an open, empty treasure chest on parchment, a few gold sparkle motes drifting above it — suggesting anticipation, not absence. Warm and hopeful, not sad or lacking.
>
> PRODUCTION REQUIREMENTS — Square canvas, 480 × 480. Transparent background. Centered, generous padding. No text.
>
> SAVE AS — `collection-empty-state.png`

### 2.21–2.24 — Family-slot badges (four files)

> [COLLECTION STYLE block]
>
> SET CONTEXT — Four small round badge icons showing which family member a card belongs to. Same circular gold-rimmed badge base across all four, differing only in the simple symbol at the centre.
>
> TASK — Generate this badge: [see table]
>
> PRODUCTION REQUIREMENTS — Transparent background. Square canvas, 64 × 64 each. Identical badge base across all four. No text, no letters.

| TASK to paste | Save as |
|---|---|
| A simple flower symbol at centre, representing the mother. | `family-slot-mother.png` |
| A simple leaf symbol at centre, representing the partner. | `family-slot-partner.png` |
| Two small overlapping hearts at centre, representing something shared. | `family-slot-shared.png` |
| A simple house symbol at centre, representing the whole family. | `family-slot-family.png` |

### 2.25–2.26 — Primary button surface (two files)

> [COLLECTION STYLE block]
>
> TASK — A chunky rounded-rectangle button surface: warm gold gradient fill, darker gold-brown border, subtle top-edge highlight suggesting a soft bevel. No icon, no text — a reusable surface only, for the Pull/Open/Collect buttons. Generate two versions: (a) at rest, highlight visible; (b) a pressed/darker variant with the highlight flattened.
>
> PRODUCTION REQUIREMENTS — Landscape canvas, 400 × 100 each. Transparent background outside the rounded-rect shape. No text.
>
> SAVE AS — `gacha-button-primary-default.png`, `gacha-button-primary-pressed.png`

### 2.27 — `gacha-parchment-texture.png`

> [COLLECTION STYLE block]
>
> TASK — A seamless, tileable paper-grain texture: warm cream parchment #F2E4C8 with subtle fiber texture and faint irregular mottling. No illustration, no objects.
>
> PRODUCTION REQUIREMENTS — Square canvas, 512 × 512, must tile edge-to-edge with no visible seam. No transparency. No text.
>
> SAVE AS — `gacha-parchment-texture.png`

### 2.28 — `gacha-panel-corner.png`

> [COLLECTION STYLE block]
>
> TASK — A single gold filigree corner ornament with one faceted purple gem accent, positioned in the upper-left of the canvas only, rest of canvas empty — rotated in code to decorate all four corners of a panel.
>
> PRODUCTION REQUIREMENTS — Square canvas, 128 × 128. Transparent background. No text.
>
> SAVE AS — `gacha-panel-corner.png`

### 2.29 — `gacha-divider.png`

> [COLLECTION STYLE block]
>
> TASK — Horizontal ornamental divider: thin gold line, central diamond-shaped purple gem, small curling gold flourishes on each side, symmetrical.
>
> PRODUCTION REQUIREMENTS — Landscape canvas, 512 × 48. Transparent background. No text.
>
> SAVE AS — `gacha-divider.png`

---

# Section 3 — App icons and splash screens (2 masters → 10 files)

Uses the **CORE STYLE** block — the app icon represents the whole app, not just the Collection module.

### 3.1 — Icon master

> [CORE STYLE block]
>
> TASK — A mobile app icon: a single stylised four-petalled violet flower-star mark, centred, in pale violet #F1EAFE and cream, on a rich deep violet #5B3FA8 background with a very subtle radial glow behind the mark. Simple enough to read clearly at 40 pixels. Two tiny gold sparkles at the upper right.
>
> PRODUCTION REQUIREMENTS — Square canvas, 1024 × 1024. Full-bleed, no transparency, no rounded corners (iOS applies its own mask). Mark sits entirely within the centre 66% of the canvas. No text, no letters.
>
> SAVE AS — `icon-master.png`

### 3.2 — Splash master

> [CORE STYLE block]
>
> TASK — A portrait launch screen: deep violet #5B3FA8 fading to warm blush and cream at the bottom, the same four-petalled flower-star mark from the icon centred at 40% of the height, softly glowing, a scatter of small stars in the upper third. Nothing else.
>
> PRODUCTION REQUIREMENTS — Portrait canvas, 1290 × 2796. No text, no character. Centre stays simple — this gets cropped differently per device size.
>
> SAVE AS — `splash-master.png`

Then run the resize script in `ART_ASSET_PROMPTS.md` section 12 to turn these two masters into the 10 actual icon/splash files iOS needs (`icon-32/192/512`, `icon-maskable-512`, `apple-touch-icon-180`, and 5 splash sizes) — no need to generate those individually.

---

# Checklist

- [ ] Section 1 — 10 core-app files (completes the original 88-illustration set)
- [ ] Section 2A — 13 active Collection/Summon files (makes Collection.tsx/Summon.tsx look real)
- [ ] Section 2B — 16 queued Collection/Summon files (no rush, nothing renders them yet)
- [ ] Section 3 — 2 masters → 10 icon/splash files (needed before this can be installed to a home screen looking like a real app)

**49 files total, from 41 prompt blocks.** Combined with the 78 already deployed, that's the complete 127-file art system for the app as it stands today.
