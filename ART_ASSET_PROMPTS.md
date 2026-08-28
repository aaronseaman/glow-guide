# ART_ASSET_PROMPTS.md

Every image Glow Guide needs, as a prompt you can paste straight into ChatGPT with no editing.

---

## How to use this file

1. Open ChatGPT and start **a new conversation for each guide character**, and one more for everything else. Keeping a character in one thread helps the model hold the design steady across poses.
2. Copy one numbered prompt in full and paste it. Every prompt below is self-contained — nothing is abbreviated or left for you to reconstruct.
3. Save the result using the **exact filename** given in the prompt. Filenames are what the code looks for.
4. Put every PNG in a folder called `art-master/` outside the repository (keep these; they are your originals).
5. Run the conversion step in section 12 to produce the `.webp` files, then drop those into `public/art/`.

Until you do any of this the app still runs. Missing art shows a soft violet placeholder with the asset id on it, so you can build the whole set over several sittings without breaking anything.

**One thing to watch.** Image models drift. Every third or fourth asset, paste an earlier generation of the same character back in and say: *"Match this character exactly — same proportions, same palette, same face. Only the pose changes."*

**Counts.** This file produces **90 PNG masters** in total: 88 illustration masters (guides, environments, items, badges, scenes) plus 2 masters for the app icon and splash screen. The conversion script turns the 88 illustrations into 88 WebP files for `public/art/`, and resizes the 2 icon/splash masters into 10 separate PNG files for `public/icons/`. See the checklist in section 13 for the full breakdown.

---

## The STYLE BLOCK

This paragraph appears verbatim, in full, inside every single prompt below. It is reproduced here only so you can see it once on its own — every numbered prompt repeats it completely, because each prompt must work if pasted on its own with nothing else open.

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.

---

# 1. Guide character sheets — 30 prompts

Five guides, six poses each, generated in full below. Run each guide in its own ChatGPT conversation and generate the poses in order — the character holds together better that way.

The **CHARACTER CANON** paragraph inside each guide's six prompts is identical, word for word, across all six. That repetition is what keeps one animal looking like one animal across six different pictures. Only the TASK line, the back-reference filename, and — for pose 6 only — the anatomical detail of what's moving, change per guide.

---

## 1A. Maple — moss-cloaked hedgehog

### 1.1 — Maple, pose 1 of 6 (front idle)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Maple, a small moss-cloaked hedgehog, about three heads tall, standing upright on two short brown legs with rounded paw-feet. Body is a soft cream-coloured torso with a rounded belly. The back and shoulders are covered in a mossy cloak of overlapping soft green leaf-shapes in leaf green #6FA85B with darker sage tips, reading as spines from a distance but soft and pillowy up close. Two small green sprout leaves grow from the top of the head, curving forward. Face is cream, wide and round, with large dark eyes, a small dark nose, warm pink oval cheek blush, and a small open smile. Wears a moss-green scarf loosely around the neck and a small tan leather satchel on a strap across the body, hanging at the right hip. Short stubby arms. Overall read: gentle, grounded, growing.
>
> TASK — Full-body character illustration of Maple, facing the viewer straight on, standing in a relaxed idle pose, arms resting at the sides, weight even, calm friendly expression, eyes open, small closed-lip smile.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Character occupies roughly 80% of the frame height. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery, no props beyond those named in the canon. Flat even lighting suitable for compositing over different backgrounds.
>
> SAVE AS — `guide-maple-idle-front.png`

### 1.2 — Maple, pose 2 of 6 (three-quarter idle)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Maple, a small moss-cloaked hedgehog, about three heads tall, standing upright on two short brown legs with rounded paw-feet. Body is a soft cream-coloured torso with a rounded belly. The back and shoulders are covered in a mossy cloak of overlapping soft green leaf-shapes in leaf green #6FA85B with darker sage tips, reading as spines from a distance but soft and pillowy up close. Two small green sprout leaves grow from the top of the head, curving forward. Face is cream, wide and round, with large dark eyes, a small dark nose, warm pink oval cheek blush, and a small open smile. Wears a moss-green scarf loosely around the neck and a small tan leather satchel on a strap across the body, hanging at the right hip. Short stubby arms. Overall read: gentle, grounded, growing.
>
> TASK — Full-body character illustration of Maple in a three-quarter view turned slightly to the viewer's left, standing idle, one paw raised in a small friendly wave at shoulder height, head tilted very slightly, warm open-mouthed smile, eyes crinkled with warmth.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Character occupies roughly 80% of the frame height. Same scale, proportions, palette and costume as `guide-maple-idle-front.png`. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery.
>
> SAVE AS — `guide-maple-idle-three-quarter.png`

### 1.3 — Maple, pose 3 of 6 (listening)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Maple, a small moss-cloaked hedgehog, about three heads tall, standing upright on two short brown legs with rounded paw-feet. Body is a soft cream-coloured torso with a rounded belly. The back and shoulders are covered in a mossy cloak of overlapping soft green leaf-shapes in leaf green #6FA85B with darker sage tips, reading as spines from a distance but soft and pillowy up close. Two small green sprout leaves grow from the top of the head, curving forward. Face is cream, wide and round, with large dark eyes, a small dark nose, warm pink oval cheek blush, and a small open smile. Wears a moss-green scarf loosely around the neck and a small tan leather satchel on a strap across the body, hanging at the right hip. Short stubby arms. Overall read: gentle, grounded, growing.
>
> TASK — Full-body illustration of Maple sitting down on the ground, front-facing, both paws resting together in the lap, leaning very slightly forward, head tilted, eyes soft and attentive, mouth in a small gentle closed smile. The expression must read as unhurried listening — patient, not expectant, not eager. This pose appears when the user is being asked how she feels, so it must never look like it wants an answer.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Same scale, proportions, palette and costume as `guide-maple-idle-front.png`. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery.
>
> SAVE AS — `guide-maple-listening.png`

### 1.4 — Maple, pose 4 of 6 (breathing)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Maple, a small moss-cloaked hedgehog, about three heads tall, standing upright on two short brown legs with rounded paw-feet. Body is a soft cream-coloured torso with a rounded belly. The back and shoulders are covered in a mossy cloak of overlapping soft green leaf-shapes in leaf green #6FA85B with darker sage tips, reading as spines from a distance but soft and pillowy up close. Two small green sprout leaves grow from the top of the head, curving forward. Face is cream, wide and round, with large dark eyes, a small dark nose, warm pink oval cheek blush, and a small open smile. Wears a moss-green scarf loosely around the neck and a small tan leather satchel on a strap across the body, hanging at the right hip. Short stubby arms. Overall read: gentle, grounded, growing.
>
> TASK — Full-body illustration of Maple sitting cross-legged on a small round violet cushion (#A98BE0 with a paler #F1EAFE top face), front-facing, eyes gently closed, paws resting palm-up on the knees, face completely serene, mouth a small soft curve. A few tiny pale gold sparkle motes float around the shoulders. The pose is used behind a breathing exercise, so it must be perfectly still and symmetrical.
>
> PRODUCTION REQUIREMENTS — Single character plus the cushion only. Centred, complete silhouette, nothing cropped. Transparent background. 8% padding on all sides. Same scale, proportions, palette and costume as `guide-maple-idle-front.png`. Square canvas, 1024 × 1024. No scenery, no ground shadow.
>
> SAVE AS — `guide-maple-breathing.png`

### 1.5 — Maple, pose 5 of 6 (proud)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Maple, a small moss-cloaked hedgehog, about three heads tall, standing upright on two short brown legs with rounded paw-feet. Body is a soft cream-coloured torso with a rounded belly. The back and shoulders are covered in a mossy cloak of overlapping soft green leaf-shapes in leaf green #6FA85B with darker sage tips, reading as spines from a distance but soft and pillowy up close. Two small green sprout leaves grow from the top of the head, curving forward. Face is cream, wide and round, with large dark eyes, a small dark nose, warm pink oval cheek blush, and a small open smile. Wears a moss-green scarf loosely around the neck and a small tan leather satchel on a strap across the body, hanging at the right hip. Short stubby arms. Overall read: gentle, grounded, growing.
>
> TASK — Full-body illustration of Maple standing front-facing with both paws pressed together at the chest, shoulders lifted slightly, eyes warm and crinkled, wearing a quiet contented smile. The emotion is *quiet pride in someone else* — the way a friend looks when you tell them you managed something small. It must not read as excitement, applause, or congratulation. No jumping, no arms in the air, no confetti.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette, nothing cropped. Transparent background. 8% padding. Same scale, proportions, palette and costume as `guide-maple-idle-front.png`. Square canvas, 1024 × 1024. No scenery, no ground shadow.
>
> SAVE AS — `guide-maple-proud.png`

### 1.6 — Maple, pose 6 of 6 (celebrating)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Maple, a small moss-cloaked hedgehog, about three heads tall, standing upright on two short brown legs with rounded paw-feet. Body is a soft cream-coloured torso with a rounded belly. The back and shoulders are covered in a mossy cloak of overlapping soft green leaf-shapes in leaf green #6FA85B with darker sage tips, reading as spines from a distance but soft and pillowy up close. Two small green sprout leaves grow from the top of the head, curving forward. Face is cream, wide and round, with large dark eyes, a small dark nose, warm pink oval cheek blush, and a small open smile. Wears a moss-green scarf loosely around the neck and a small tan leather satchel on a strap across the body, hanging at the right hip. Short stubby arms. Overall read: gentle, grounded, growing.
>
> TASK — Full-body illustration of Maple celebrating: both short arms raised in a small happy cheer, up on tiptoes, eyes closed in a delighted smile, **the two head sprouts bouncing upward** as if caught mid-motion. A scatter of small violet and gold sparkle motes and two or three tiny pale petals float around. Warm and gentle — a delighted friend, not a fireworks display.
>
> PRODUCTION REQUIREMENTS — Single character plus the small floating sparkles. Centred, complete silhouette, nothing cropped at any edge including the raised arms and sparkles. Transparent background. 10% padding on all sides to accommodate the raised arms. Same scale, proportions, palette and costume as `guide-maple-idle-front.png`. Square canvas, 1024 × 1024.
>
> SAVE AS — `guide-maple-celebrating.png`

---

## 1B. Clover — meadow rabbit

### 1.7 — Clover, pose 1 of 6 (front idle)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Clover, a small meadow rabbit, about three heads tall, standing upright on two short legs with rounded paw-feet. Coat is soft warm white with a faint cream underbelly. Long upright ears with dusty blush pink #F4879D inner surfaces, one ear tipping over at the top third. Round face with large dark eyes, a tiny pink nose, blush cheek ovals, and a small closed smile. Wears a short sage-green cape fastened at the throat with a small gold clasp, and a single white clover flower tucked behind the left ear. Small round fluffy tail. Short stubby arms. Overall read: quick, kind, noticing.
>
> TASK — Full-body character illustration of Clover, facing the viewer straight on, standing in a relaxed idle pose, arms resting at the sides, weight even, calm friendly expression, eyes open, small closed-lip smile.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Character occupies roughly 80% of the frame height. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery, no props beyond those named in the canon. Flat even lighting suitable for compositing over different backgrounds.
>
> SAVE AS — `guide-clover-idle-front.png`

### 1.8 — Clover, pose 2 of 6 (three-quarter idle)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Clover, a small meadow rabbit, about three heads tall, standing upright on two short legs with rounded paw-feet. Coat is soft warm white with a faint cream underbelly. Long upright ears with dusty blush pink #F4879D inner surfaces, one ear tipping over at the top third. Round face with large dark eyes, a tiny pink nose, blush cheek ovals, and a small closed smile. Wears a short sage-green cape fastened at the throat with a small gold clasp, and a single white clover flower tucked behind the left ear. Small round fluffy tail. Short stubby arms. Overall read: quick, kind, noticing.
>
> TASK — Full-body character illustration of Clover in a three-quarter view turned slightly to the viewer's left, standing idle, one paw raised in a small friendly wave at shoulder height, head tilted very slightly, warm open-mouthed smile, eyes crinkled with warmth.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Character occupies roughly 80% of the frame height. Same scale, proportions, palette and costume as `guide-clover-idle-front.png`. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery.
>
> SAVE AS — `guide-clover-idle-three-quarter.png`

### 1.9 — Clover, pose 3 of 6 (listening)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Clover, a small meadow rabbit, about three heads tall, standing upright on two short legs with rounded paw-feet. Coat is soft warm white with a faint cream underbelly. Long upright ears with dusty blush pink #F4879D inner surfaces, one ear tipping over at the top third. Round face with large dark eyes, a tiny pink nose, blush cheek ovals, and a small closed smile. Wears a short sage-green cape fastened at the throat with a small gold clasp, and a single white clover flower tucked behind the left ear. Small round fluffy tail. Short stubby arms. Overall read: quick, kind, noticing.
>
> TASK — Full-body illustration of Clover sitting down on the ground, front-facing, both paws resting together in the lap, leaning very slightly forward, head tilted, eyes soft and attentive, mouth in a small gentle closed smile. The expression must read as unhurried listening — patient, not expectant, not eager. This pose appears when the user is being asked how she feels, so it must never look like it wants an answer.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Same scale, proportions, palette and costume as `guide-clover-idle-front.png`. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery.
>
> SAVE AS — `guide-clover-listening.png`

### 1.10 — Clover, pose 4 of 6 (breathing)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Clover, a small meadow rabbit, about three heads tall, standing upright on two short legs with rounded paw-feet. Coat is soft warm white with a faint cream underbelly. Long upright ears with dusty blush pink #F4879D inner surfaces, one ear tipping over at the top third. Round face with large dark eyes, a tiny pink nose, blush cheek ovals, and a small closed smile. Wears a short sage-green cape fastened at the throat with a small gold clasp, and a single white clover flower tucked behind the left ear. Small round fluffy tail. Short stubby arms. Overall read: quick, kind, noticing.
>
> TASK — Full-body illustration of Clover sitting cross-legged on a small round violet cushion (#A98BE0 with a paler #F1EAFE top face), front-facing, eyes gently closed, paws resting palm-up on the knees, face completely serene, mouth a small soft curve. A few tiny pale gold sparkle motes float around the shoulders. The pose is used behind a breathing exercise, so it must be perfectly still and symmetrical.
>
> PRODUCTION REQUIREMENTS — Single character plus the cushion only. Centred, complete silhouette, nothing cropped. Transparent background. 8% padding on all sides. Same scale, proportions, palette and costume as `guide-clover-idle-front.png`. Square canvas, 1024 × 1024. No scenery, no ground shadow.
>
> SAVE AS — `guide-clover-breathing.png`

### 1.11 — Clover, pose 5 of 6 (proud)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Clover, a small meadow rabbit, about three heads tall, standing upright on two short legs with rounded paw-feet. Coat is soft warm white with a faint cream underbelly. Long upright ears with dusty blush pink #F4879D inner surfaces, one ear tipping over at the top third. Round face with large dark eyes, a tiny pink nose, blush cheek ovals, and a small closed smile. Wears a short sage-green cape fastened at the throat with a small gold clasp, and a single white clover flower tucked behind the left ear. Small round fluffy tail. Short stubby arms. Overall read: quick, kind, noticing.
>
> TASK — Full-body illustration of Clover standing front-facing with both paws pressed together at the chest, shoulders lifted slightly, eyes warm and crinkled, wearing a quiet contented smile. The emotion is *quiet pride in someone else* — the way a friend looks when you tell them you managed something small. It must not read as excitement, applause, or congratulation. No jumping, no arms in the air, no confetti.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette, nothing cropped. Transparent background. 8% padding. Same scale, proportions, palette and costume as `guide-clover-idle-front.png`. Square canvas, 1024 × 1024. No scenery, no ground shadow.
>
> SAVE AS — `guide-clover-proud.png`

### 1.12 — Clover, pose 6 of 6 (celebrating)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Clover, a small meadow rabbit, about three heads tall, standing upright on two short legs with rounded paw-feet. Coat is soft warm white with a faint cream underbelly. Long upright ears with dusty blush pink #F4879D inner surfaces, one ear tipping over at the top third. Round face with large dark eyes, a tiny pink nose, blush cheek ovals, and a small closed smile. Wears a short sage-green cape fastened at the throat with a small gold clasp, and a single white clover flower tucked behind the left ear. Small round fluffy tail. Short stubby arms. Overall read: quick, kind, noticing.
>
> TASK — Full-body illustration of Clover celebrating: both short arms raised in a small happy cheer, up on tiptoes, eyes closed in a delighted smile, **both long ears lifting excitedly upward, including the one that normally tips over**, as if caught mid-bounce. A scatter of small violet and gold sparkle motes and two or three tiny pale petals float around. Warm and gentle — a delighted friend, not a fireworks display.
>
> PRODUCTION REQUIREMENTS — Single character plus the small floating sparkles. Centred, complete silhouette, nothing cropped at any edge including the raised arms, lifted ears and sparkles. Transparent background. 10% padding on all sides to accommodate the raised arms and ears. Same scale, proportions, palette and costume as `guide-clover-idle-front.png`. Square canvas, 1024 × 1024.
>
> SAVE AS — `guide-clover-celebrating.png`

---

## 1C. Juniper — ember fox

### 1.13 — Juniper, pose 1 of 6 (front idle)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Juniper, a small ember fox, about three heads tall, standing upright on two short legs with dark rounded paw-feet. Coat is warm burnt orange #E08A4A with a cream muzzle, cream chest and cream tail tip. Large bushy tail curling up behind. Pointed ears with dark tips and warm cream inner surfaces. Round face with large dark eyes, a small dark nose, faint blush cheeks and a small confident closed smile with one corner slightly higher. Wears a deep violet #5B3FA8 travelling coat with a warm gold #F5C13D trim at the collar and cuffs. Short stubby arms. Overall read: direct, warm, wry.
>
> TASK — Full-body character illustration of Juniper, facing the viewer straight on, standing in a relaxed idle pose, arms resting at the sides, weight even, calm friendly expression, eyes open, small closed-lip smile.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Character occupies roughly 80% of the frame height. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery, no props beyond those named in the canon. Flat even lighting suitable for compositing over different backgrounds.
>
> SAVE AS — `guide-juniper-idle-front.png`

### 1.14 — Juniper, pose 2 of 6 (three-quarter idle)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Juniper, a small ember fox, about three heads tall, standing upright on two short legs with dark rounded paw-feet. Coat is warm burnt orange #E08A4A with a cream muzzle, cream chest and cream tail tip. Large bushy tail curling up behind. Pointed ears with dark tips and warm cream inner surfaces. Round face with large dark eyes, a small dark nose, faint blush cheeks and a small confident closed smile with one corner slightly higher. Wears a deep violet #5B3FA8 travelling coat with a warm gold #F5C13D trim at the collar and cuffs. Short stubby arms. Overall read: direct, warm, wry.
>
> TASK — Full-body character illustration of Juniper in a three-quarter view turned slightly to the viewer's left, standing idle, one paw raised in a small friendly wave at shoulder height, head tilted very slightly, warm open-mouthed smile, eyes crinkled with warmth.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Character occupies roughly 80% of the frame height. Same scale, proportions, palette and costume as `guide-juniper-idle-front.png`. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery.
>
> SAVE AS — `guide-juniper-idle-three-quarter.png`

### 1.15 — Juniper, pose 3 of 6 (listening)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Juniper, a small ember fox, about three heads tall, standing upright on two short legs with dark rounded paw-feet. Coat is warm burnt orange #E08A4A with a cream muzzle, cream chest and cream tail tip. Large bushy tail curling up behind. Pointed ears with dark tips and warm cream inner surfaces. Round face with large dark eyes, a small dark nose, faint blush cheeks and a small confident closed smile with one corner slightly higher. Wears a deep violet #5B3FA8 travelling coat with a warm gold #F5C13D trim at the collar and cuffs. Short stubby arms. Overall read: direct, warm, wry.
>
> TASK — Full-body illustration of Juniper sitting down on the ground, front-facing, both paws resting together in the lap, leaning very slightly forward, head tilted, eyes soft and attentive, mouth in a small gentle closed smile. The expression must read as unhurried listening — patient, not expectant, not eager. This pose appears when the user is being asked how she feels, so it must never look like it wants an answer.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Same scale, proportions, palette and costume as `guide-juniper-idle-front.png`. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery.
>
> SAVE AS — `guide-juniper-listening.png`

### 1.16 — Juniper, pose 4 of 6 (breathing)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Juniper, a small ember fox, about three heads tall, standing upright on two short legs with dark rounded paw-feet. Coat is warm burnt orange #E08A4A with a cream muzzle, cream chest and cream tail tip. Large bushy tail curling up behind. Pointed ears with dark tips and warm cream inner surfaces. Round face with large dark eyes, a small dark nose, faint blush cheeks and a small confident closed smile with one corner slightly higher. Wears a deep violet #5B3FA8 travelling coat with a warm gold #F5C13D trim at the collar and cuffs. Short stubby arms. Overall read: direct, warm, wry.
>
> TASK — Full-body illustration of Juniper sitting cross-legged on a small round violet cushion (#A98BE0 with a paler #F1EAFE top face), front-facing, eyes gently closed, paws resting palm-up on the knees, tail curled calmly around one side, face completely serene, mouth a small soft curve. A few tiny pale gold sparkle motes float around the shoulders. The pose is used behind a breathing exercise, so it must be perfectly still and symmetrical.
>
> PRODUCTION REQUIREMENTS — Single character plus the cushion only. Centred, complete silhouette, nothing cropped. Transparent background. 8% padding on all sides. Same scale, proportions, palette and costume as `guide-juniper-idle-front.png`. Square canvas, 1024 × 1024. No scenery, no ground shadow.
>
> SAVE AS — `guide-juniper-breathing.png`

### 1.17 — Juniper, pose 5 of 6 (proud)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Juniper, a small ember fox, about three heads tall, standing upright on two short legs with dark rounded paw-feet. Coat is warm burnt orange #E08A4A with a cream muzzle, cream chest and cream tail tip. Large bushy tail curling up behind. Pointed ears with dark tips and warm cream inner surfaces. Round face with large dark eyes, a small dark nose, faint blush cheeks and a small confident closed smile with one corner slightly higher. Wears a deep violet #5B3FA8 travelling coat with a warm gold #F5C13D trim at the collar and cuffs. Short stubby arms. Overall read: direct, warm, wry.
>
> TASK — Full-body illustration of Juniper standing front-facing with both paws pressed together at the chest, shoulders lifted slightly, eyes warm and crinkled, wearing a quiet contented smile. The emotion is *quiet pride in someone else* — the way a friend looks when you tell them you managed something small. It must not read as excitement, applause, or congratulation. No jumping, no arms in the air, no confetti.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette, nothing cropped. Transparent background. 8% padding. Same scale, proportions, palette and costume as `guide-juniper-idle-front.png`. Square canvas, 1024 × 1024. No scenery, no ground shadow.
>
> SAVE AS — `guide-juniper-proud.png`

### 1.18 — Juniper, pose 6 of 6 (celebrating)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Juniper, a small ember fox, about three heads tall, standing upright on two short legs with dark rounded paw-feet. Coat is warm burnt orange #E08A4A with a cream muzzle, cream chest and cream tail tip. Large bushy tail curling up behind. Pointed ears with dark tips and warm cream inner surfaces. Round face with large dark eyes, a small dark nose, faint blush cheeks and a small confident closed smile with one corner slightly higher. Wears a deep violet #5B3FA8 travelling coat with a warm gold #F5C13D trim at the collar and cuffs. Short stubby arms. Overall read: direct, warm, wry.
>
> TASK — Full-body illustration of Juniper celebrating: both short arms raised in a small happy cheer, up on tiptoes, eyes closed in a delighted smile, **the large bushy tail flicking up mid-air behind**, as if caught mid-motion. A scatter of small violet and gold sparkle motes and two or three tiny pale petals float around. Warm and gentle — a delighted friend, not a fireworks display.
>
> PRODUCTION REQUIREMENTS — Single character plus the small floating sparkles. Centred, complete silhouette, nothing cropped at any edge including the raised arms, flicked tail and sparkles. Transparent background. 10% padding on all sides to accommodate the raised arms and tail. Same scale, proportions, palette and costume as `guide-juniper-idle-front.png`. Square canvas, 1024 × 1024.
>
> SAVE AS — `guide-juniper-celebrating.png`

---

## 1D. Moss — lantern bear

### 1.19 — Moss, pose 1 of 6 (front idle)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Moss, a small lantern bear, about two and a half heads tall and noticeably rounder and heavier than the other guides. Coat is soft warm brown #8B6B4A with a paler cream muzzle and belly. Small rounded ears. Round face with large calm dark eyes set slightly wide apart, a broad dark nose, blush cheeks and a small closed contented smile. Wears a thick cream knitted scarf wound twice around the neck. Carries a small warm gold #F5C13D lantern with a soft glow, held low in the right paw. Short thick arms, slow heavy stance. Overall read: patient, solid, unhurried.
>
> TASK — Full-body character illustration of Moss, facing the viewer straight on, standing in a relaxed idle pose, the lantern held low and steady in the right paw, left arm resting at the side, weight even, calm friendly expression, eyes open, small closed-lip smile.
>
> PRODUCTION REQUIREMENTS — Single character plus the lantern he carries. Centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Character occupies roughly 80% of the frame height. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery, no props beyond those named in the canon. Flat even lighting suitable for compositing over different backgrounds.
>
> SAVE AS — `guide-moss-idle-front.png`

### 1.20 — Moss, pose 2 of 6 (three-quarter idle)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Moss, a small lantern bear, about two and a half heads tall and noticeably rounder and heavier than the other guides. Coat is soft warm brown #8B6B4A with a paler cream muzzle and belly. Small rounded ears. Round face with large calm dark eyes set slightly wide apart, a broad dark nose, blush cheeks and a small closed contented smile. Wears a thick cream knitted scarf wound twice around the neck. Carries a small warm gold #F5C13D lantern with a soft glow, held low in the right paw. Short thick arms, slow heavy stance. Overall read: patient, solid, unhurried.
>
> TASK — Full-body character illustration of Moss in a three-quarter view turned slightly to the viewer's left, standing idle, the lantern still held low in the right paw, the left paw raised in a small friendly wave at shoulder height, head tilted very slightly, warm open-mouthed smile, eyes crinkled with warmth.
>
> PRODUCTION REQUIREMENTS — Single character plus the lantern, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Character occupies roughly 80% of the frame height. Same scale, proportions, palette and costume as `guide-moss-idle-front.png`. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery.
>
> SAVE AS — `guide-moss-idle-three-quarter.png`

### 1.21 — Moss, pose 3 of 6 (listening)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Moss, a small lantern bear, about two and a half heads tall and noticeably rounder and heavier than the other guides. Coat is soft warm brown #8B6B4A with a paler cream muzzle and belly. Small rounded ears. Round face with large calm dark eyes set slightly wide apart, a broad dark nose, blush cheeks and a small closed contented smile. Wears a thick cream knitted scarf wound twice around the neck. Carries a small warm gold #F5C13D lantern with a soft glow, held low in the right paw. Short thick arms, slow heavy stance. Overall read: patient, solid, unhurried.
>
> TASK — Full-body illustration of Moss sitting down on the ground, front-facing, the lantern resting on the ground beside him still glowing, both paws resting together in the lap, leaning very slightly forward, head tilted, eyes soft and attentive, mouth in a small gentle closed smile. The expression must read as unhurried listening — patient, not expectant, not eager. This pose appears when the user is being asked how she feels, so it must never look like it wants an answer.
>
> PRODUCTION REQUIREMENTS — Single character plus the lantern beside him, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Same scale, proportions, palette and costume as `guide-moss-idle-front.png`. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery.
>
> SAVE AS — `guide-moss-listening.png`

### 1.22 — Moss, pose 4 of 6 (breathing)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Moss, a small lantern bear, about two and a half heads tall and noticeably rounder and heavier than the other guides. Coat is soft warm brown #8B6B4A with a paler cream muzzle and belly. Small rounded ears. Round face with large calm dark eyes set slightly wide apart, a broad dark nose, blush cheeks and a small closed contented smile. Wears a thick cream knitted scarf wound twice around the neck. Carries a small warm gold #F5C13D lantern with a soft glow, held low in the right paw. Short thick arms, slow heavy stance. Overall read: patient, solid, unhurried.
>
> TASK — Full-body illustration of Moss sitting cross-legged on a small round violet cushion (#A98BE0 with a paler #F1EAFE top face), front-facing, the lantern set on the cushion beside him still glowing softly, eyes gently closed, both paws resting palm-up on the knees, face completely serene, mouth a small soft curve. A few tiny pale gold sparkle motes float around the shoulders. The pose is used behind a breathing exercise, so it must be perfectly still and symmetrical.
>
> PRODUCTION REQUIREMENTS — Single character plus the cushion and lantern only. Centred, complete silhouette, nothing cropped. Transparent background. 8% padding on all sides. Same scale, proportions, palette and costume as `guide-moss-idle-front.png`. Square canvas, 1024 × 1024. No scenery, no ground shadow.
>
> SAVE AS — `guide-moss-breathing.png`

### 1.23 — Moss, pose 5 of 6 (proud)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Moss, a small lantern bear, about two and a half heads tall and noticeably rounder and heavier than the other guides. Coat is soft warm brown #8B6B4A with a paler cream muzzle and belly. Small rounded ears. Round face with large calm dark eyes set slightly wide apart, a broad dark nose, blush cheeks and a small closed contented smile. Wears a thick cream knitted scarf wound twice around the neck. Carries a small warm gold #F5C13D lantern with a soft glow, held low in the right paw. Short thick arms, slow heavy stance. Overall read: patient, solid, unhurried.
>
> TASK — Full-body illustration of Moss standing front-facing, the lantern hooked over one forearm, both paws pressed together at the chest, shoulders lifted slightly, eyes warm and crinkled, wearing a quiet contented smile. The emotion is *quiet pride in someone else* — the way a friend looks when you tell them you managed something small. It must not read as excitement, applause, or congratulation. No jumping, no arms in the air, no confetti.
>
> PRODUCTION REQUIREMENTS — Single character plus the lantern, centred, complete silhouette, nothing cropped. Transparent background. 8% padding. Same scale, proportions, palette and costume as `guide-moss-idle-front.png`. Square canvas, 1024 × 1024. No scenery, no ground shadow.
>
> SAVE AS — `guide-moss-proud.png`

### 1.24 — Moss, pose 6 of 6 (celebrating)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Moss, a small lantern bear, about two and a half heads tall and noticeably rounder and heavier than the other guides. Coat is soft warm brown #8B6B4A with a paler cream muzzle and belly. Small rounded ears. Round face with large calm dark eyes set slightly wide apart, a broad dark nose, blush cheeks and a small closed contented smile. Wears a thick cream knitted scarf wound twice around the neck. Carries a small warm gold #F5C13D lantern with a soft glow, held low in the right paw. Short thick arms, slow heavy stance. Overall read: patient, solid, unhurried.
>
> TASK — Full-body illustration of Moss celebrating: **the lantern raised high overhead in the right paw, glowing brighter**, the left arm raised in a small happy gesture, up on his toes as far as his heavy build allows, eyes closed in a delighted smile, ear tufts perking upward. A scatter of small violet and gold sparkle motes and two or three tiny pale petals float around. Warm and gentle — a delighted friend, not a fireworks display.
>
> PRODUCTION REQUIREMENTS — Single character plus lantern and small floating sparkles. Centred, complete silhouette, nothing cropped at any edge including the raised lantern arm and sparkles. Transparent background. 10% padding on all sides to accommodate the raised arm. Same scale, proportions, palette and costume as `guide-moss-idle-front.png`. Square canvas, 1024 × 1024.
>
> SAVE AS — `guide-moss-celebrating.png`

---

## 1E. Sora — night owl

### 1.25 — Sora, pose 1 of 6 (front idle)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Sora, a small night owl, about two and a half heads tall, standing upright on two small sturdy talon-feet. Plumage is mid violet #7355C7 across the back and wings, shading to pale violet #F1EAFE on the face disc and chest. Small feather tufts at the top of the head. Large round dark eyes with a single soft highlight each, a small warm gold #F5C13D beak, and faint blush on the face disc. Wings read as soft rounded arms rather than feathered limbs. Wears a deep violet hooded shoulder-cloak with a scattering of tiny gold star motifs, hood down. Overall read: quiet, watchful, awake at odd hours.
>
> TASK — Full-body character illustration of Sora, facing the viewer straight on, standing in a relaxed idle pose, wing-arms resting at the sides, weight even, calm friendly expression, eyes open, small closed-beak smile.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Character occupies roughly 80% of the frame height. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery, no props beyond those named in the canon. Flat even lighting suitable for compositing over different backgrounds.
>
> SAVE AS — `guide-sora-idle-front.png`

### 1.26 — Sora, pose 2 of 6 (three-quarter idle)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Sora, a small night owl, about two and a half heads tall, standing upright on two small sturdy talon-feet. Plumage is mid violet #7355C7 across the back and wings, shading to pale violet #F1EAFE on the face disc and chest. Small feather tufts at the top of the head. Large round dark eyes with a single soft highlight each, a small warm gold #F5C13D beak, and faint blush on the face disc. Wings read as soft rounded arms rather than feathered limbs. Wears a deep violet hooded shoulder-cloak with a scattering of tiny gold star motifs, hood down. Overall read: quiet, watchful, awake at odd hours.
>
> TASK — Full-body character illustration of Sora in a three-quarter view turned slightly to the viewer's left, standing idle, one wing-arm raised in a small friendly wave at shoulder height, head tilted very slightly, warm open-beak smile, eyes crinkled with warmth.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Character occupies roughly 80% of the frame height. Same scale, proportions, palette and costume as `guide-sora-idle-front.png`. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery.
>
> SAVE AS — `guide-sora-idle-three-quarter.png`

### 1.27 — Sora, pose 3 of 6 (listening)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Sora, a small night owl, about two and a half heads tall, standing upright on two small sturdy talon-feet. Plumage is mid violet #7355C7 across the back and wings, shading to pale violet #F1EAFE on the face disc and chest. Small feather tufts at the top of the head. Large round dark eyes with a single soft highlight each, a small warm gold #F5C13D beak, and faint blush on the face disc. Wings read as soft rounded arms rather than feathered limbs. Wears a deep violet hooded shoulder-cloak with a scattering of tiny gold star motifs, hood down. Overall read: quiet, watchful, awake at odd hours.
>
> TASK — Full-body illustration of Sora sitting down on the ground, front-facing, both wing-arms resting together in the lap, leaning very slightly forward, head tilted, eyes soft and attentive, beak closed in a small gentle line. The expression must read as unhurried listening — patient, not expectant, not eager. This pose appears when the user is being asked how she feels, so it must never look like it wants an answer.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Same scale, proportions, palette and costume as `guide-sora-idle-front.png`. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery.
>
> SAVE AS — `guide-sora-listening.png`

### 1.28 — Sora, pose 4 of 6 (breathing)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Sora, a small night owl, about two and a half heads tall, standing upright on two small sturdy talon-feet. Plumage is mid violet #7355C7 across the back and wings, shading to pale violet #F1EAFE on the face disc and chest. Small feather tufts at the top of the head. Large round dark eyes with a single soft highlight each, a small warm gold #F5C13D beak, and faint blush on the face disc. Wings read as soft rounded arms rather than feathered limbs. Wears a deep violet hooded shoulder-cloak with a scattering of tiny gold star motifs, hood down. Overall read: quiet, watchful, awake at odd hours.
>
> TASK — Full-body illustration of Sora sitting cross-legged on a small round violet cushion (#A98BE0 with a paler #F1EAFE top face), front-facing, eyes gently closed, wing-arms resting folded on the knees, face completely serene. A few tiny pale gold sparkle motes float around the shoulders. The pose is used behind a breathing exercise, so it must be perfectly still and symmetrical.
>
> PRODUCTION REQUIREMENTS — Single character plus the cushion only. Centred, complete silhouette, nothing cropped. Transparent background. 8% padding on all sides. Same scale, proportions, palette and costume as `guide-sora-idle-front.png`. Square canvas, 1024 × 1024. No scenery, no ground shadow.
>
> SAVE AS — `guide-sora-breathing.png`

### 1.29 — Sora, pose 5 of 6 (proud)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Sora, a small night owl, about two and a half heads tall, standing upright on two small sturdy talon-feet. Plumage is mid violet #7355C7 across the back and wings, shading to pale violet #F1EAFE on the face disc and chest. Small feather tufts at the top of the head. Large round dark eyes with a single soft highlight each, a small warm gold #F5C13D beak, and faint blush on the face disc. Wings read as soft rounded arms rather than feathered limbs. Wears a deep violet hooded shoulder-cloak with a scattering of tiny gold star motifs, hood down. Overall read: quiet, watchful, awake at odd hours.
>
> TASK — Full-body illustration of Sora standing front-facing with both wing-arms pressed together at the chest, shoulders lifted slightly, eyes warm and crinkled, wearing a quiet contented expression. The emotion is *quiet pride in someone else* — the way a friend looks when you tell them you managed something small. It must not read as excitement, applause, or congratulation. No jumping, no arms in the air, no confetti.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette, nothing cropped. Transparent background. 8% padding. Same scale, proportions, palette and costume as `guide-sora-idle-front.png`. Square canvas, 1024 × 1024. No scenery, no ground shadow.
>
> SAVE AS — `guide-sora-proud.png`

### 1.30 — Sora, pose 6 of 6 (celebrating)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> CHARACTER CANON — Sora, a small night owl, about two and a half heads tall, standing upright on two small sturdy talon-feet. Plumage is mid violet #7355C7 across the back and wings, shading to pale violet #F1EAFE on the face disc and chest. Small feather tufts at the top of the head. Large round dark eyes with a single soft highlight each, a small warm gold #F5C13D beak, and faint blush on the face disc. Wings read as soft rounded arms rather than feathered limbs. Wears a deep violet hooded shoulder-cloak with a scattering of tiny gold star motifs, hood down. Overall read: quiet, watchful, awake at odd hours.
>
> TASK — Full-body illustration of Sora celebrating: **both wing-arms spread outward and slightly raised, small head tufts lifting upward**, up on tiptoes, eyes closed in a delighted expression, as if caught mid-motion. A scatter of small violet and gold sparkle motes and two or three tiny pale petals float around. Warm and gentle — a delighted friend, not a fireworks display.
>
> PRODUCTION REQUIREMENTS — Single character plus the small floating sparkles. Centred, complete silhouette, nothing cropped at any edge including the spread wing-arms and sparkles. Transparent background. 10% padding on all sides to accommodate the spread wings. Same scale, proportions, palette and costume as `guide-sora-idle-front.png`. Square canvas, 1024 × 1024.
>
> SAVE AS — `guide-sora-celebrating.png`

---

# 2. Guide selection board

### 2.1 — Selection board background

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> TASK — A soft empty background illustration for a character-selection screen. A gentle glade at dawn: pale violet sky washing to warm cream at the horizon, a soft grassy clearing in the lower third, a few out-of-focus blossom trees at the far edges, scattered small wildflowers, three or four floating violet light motes. The centre 70% of the image must be visually calm and uncluttered, because five character cards are composited on top of it.
>
> PRODUCTION REQUIREMENTS — No characters. No text. Portrait canvas, 1024 × 1536. Very low contrast in the centre, detail pushed to the outer edges. Soft focus throughout.
>
> SAVE AS — `guide-board-bg.png`

---

# 3. Intro storyboard (6 pages)

One conversation, six images, generated in order. Each page is a wordless illustration; the app supplies the words.

For every page, paste this preamble first, then the page-specific TASK:

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> SERIES CONTEXT — This is one page of a six-page wordless storyboard for a gentle app that supports new mothers. The mood arc across the six pages is: arrival → tiredness → being met → small tending → things growing → a settled quiet. No human faces are ever shown in close-up; if a person appears at all she is a distant, softly-lit silhouette. There is never a baby's face. Every page must be legible as an emotional image, not a plot event.
>
> PRODUCTION REQUIREMENTS — Portrait canvas, 1024 × 1536. No text of any kind. Composition leaves the bottom 25% quiet and low-contrast so that caption text can sit over it.

| Page | TASK to paste after the preamble | Save as |
|---|---|---|
| 1 | A narrow stone path leading into a quiet violet-and-green garden at first light. Soft mist, a low arch of blossom overhead, small wildflowers along the verge. The path invites, and the garden beyond is only half visible. Nobody in frame. | `intro-page-1.png` |
| 2 | The same garden at dusk under a heavy overcast sky, everything in muted violet-grey. One small bench under a bare tree, empty. A single warm gold light in a distant window. The image should feel tired, not frightening. | `intro-page-2.png` |
| 3 | A small warm gold lantern sitting on the ground in that grey garden, casting a circle of warm light on the grass, with a few green shoots inside the lit circle. First warmth in the series. Nobody in frame. | `intro-page-3.png` |
| 4 | A pair of small cupped hands, seen from above, holding a single tiny green seedling in dark earth. Warm light. Hands are stylised and simple, no jewellery, no visible face or body. | `intro-page-4.png` |
| 5 | The garden transformed: violet blossom tree in full bloom, moss and ferns, a small clear pond, glowing amethyst crystals among the flowers, warm gold light through the leaves. Growth without anyone tending it. | `intro-page-5.png` |
| 6 | Night in the same garden. Deep violet sky with a scattering of soft white stars arranged in a loose spiral. The lantern from page 3 still lit on the ground. Deeply calm and resolved. | `intro-page-6.png` |

---

# 4. Home world environments

Four times of day. Same garden, same layout, same camera — only light changes. Generate `world-home-morning.png` first, then feed it back in for each of the other three with: *"Same garden, same camera angle, same layout. Change only the time of day."*

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> SCENE CANON — A small enclosed garden seen from a slight three-quarter elevated angle, as a cosy diorama. Left third: a low mossy stone wall with ferns at its base. Centre: an open grassy clearing with a curved pale stone path running from lower left to centre right. Right third: a single blossom tree with a thick curved trunk. Foreground lower edge: a scatter of small wildflowers in white, blush pink and gold. Mid-distance behind the clearing: soft rolling hills fading into haze. A cluster of three small violet amethyst crystals sits at the base of the tree. The clearing at centre-left must stay open and uncluttered — a character stands there.
>
> TASK — [see table]
>
> PRODUCTION REQUIREMENTS — Landscape canvas, 1536 × 1024. No characters, no people, no animals, no text. Detail kept soft and low-contrast so UI can sit over the top. The lower-left clearing must remain empty.

| TASK to paste | Save as |
|---|---|
| Render the scene canon in early morning light: pale blue-violet sky, low warm sun from the left, long soft shadows, dew highlights, cool blue in the shadows. | `world-home-morning.png` |
| Render the scene canon at midday: bright clear sky blue #3F8FDE at the top fading paler at the horizon, high sun, short shadows, fully saturated greens, warm and open. | `world-home-afternoon.png` |
| Render the scene canon at golden hour: warm amber and blush sky, long low light from the right, gold rim-light on the tree and wall, deep violet shadows. | `world-home-evening.png` |
| Render the scene canon at night: deep violet #5B3FA8 sky with soft white stars, cool moonlight, the amethyst crystals glowing gently, warm gold light from small lanterns along the path. Calm, safe, not gloomy. | `world-home-night.png` |

---

# 5. Weather icons (5)

One prompt produces the full set. Ask for them one at a time if the model struggles to keep the sizing consistent.

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> SET CONTEXT — Five weather icons that a woman taps to say how she is feeling today. They are emotional weather, not a forecast, and none of them may look like a warning or an alarm. The heavy and stormy icons especially must feel held and soft, never threatening. All five share one visual system: a single chunky rounded symbol, front-on, no perspective, no ground, filling the same proportion of the frame so they line up in a row.
>
> TASK — Generate this icon: [see table]
>
> PRODUCTION REQUIREMENTS — Transparent background. Square canvas, 512 × 512. Symbol occupies 76% of the frame, centred, complete, nothing cropped. No text, no border, no container shape, no drop shadow.

| TASK to paste | Save as |
|---|---|
| A warm gold #F5C13D sun with eight short rounded rays and a soft cream inner glow. Open and generous. | `weather-bright.png` |
| A small pale cream cloud with a warm gold sun peeking from behind its upper right. Gentle and mild. | `weather-soft.png` |
| A single plump lavender-grey cloud, slightly heavier at the base, with a soft violet underside. No rain, no face. Weight without menace. | `weather-heavy.png` |
| A mid-violet cloud with three soft rounded rain drops below it and one small rounded gold lightning shape. The lightning must be soft-cornered and warm gold, never sharp or white. | `weather-stormy.png` |
| A pale violet-grey six-armed snowflake with thick rounded arms and a soft cream centre. Still, quiet, muted. | `weather-numb.png` |

---

# 6. Economy assets

Same preamble for all. These are the only assets in the app allowed to look shiny.

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> SET CONTEXT — Reward objects for a gentle, non-exploitative app. They should feel like small handmade gifts, not casino prizes. Warm, tactile, softly lit. Nothing flashing, nothing metallic-chrome, no rays bursting outward, no price tags, no currency symbols.
>
> TASK — [see table]
>
> PRODUCTION REQUIREMENTS — Transparent background. Square canvas, 512 × 512 unless stated otherwise. Object occupies 78% of the frame, centred, complete, nothing cropped. Three-quarter view, soft top-left key light, warm bounce below. No text, no numerals.

| TASK to paste | Save as |
|---|---|
| A single thick round warm gold #F5C13D coin, three-quarter view, with a simple embossed four-pointed star on its face and a soft cream rim highlight. Chunky and rounded, not thin. | `econ-coin.png` |
| A single faceted violet gem, an elongated hexagonal crystal in mid violet #7355C7 with pale violet #F1EAFE highlights on the upper facets and a deeper #5B3FA8 core. Two tiny sparkle motes beside it. | `econ-gem.png` |
| A small closed wooden chest with a rounded lid, warm brown timber, pale violet metal banding and a small gold clasp. Softly worn, handmade. Closed and still. | `econ-chest-small.png` |
| A larger closed wooden chest with a domed lid, richer timber, deep violet banding, gold corner fittings, a small amethyst set into the lid. Closed and still, no glow escaping, no light beams. | `econ-chest-large.png` |
| A small cluster of five soft sparkle motes in warm gold and pale violet, four-pointed star shapes of varying size, loosely scattered. Used as a decorative overlay. | `econ-sparkles.png` |
| A small wrapped gift: a soft cream box with a violet ribbon tied in a slightly imperfect bow, and one sprig of green leaf tucked under the ribbon. | `econ-gift.png` |
| A single soft white five-pointed star with rounded points and a faint violet glow, used to represent one permanent check-in. Simple and calm. | `econ-star.png` |

---

# 7. World unlock items (18)

Same preamble for all eighteen. These are the things bought in the shop and dropped from chests.

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> SET CONTEXT — Individual garden and world objects, each shown as a small isolated diorama piece sitting on a rounded tuft of grass or stone, three-quarter elevated view, as though it could be picked up and placed into a scene.
>
> TASK — [see table]
>
> PRODUCTION REQUIREMENTS — Transparent background. Square canvas, 768 × 768. Object occupies 78% of the frame, centred, complete, nothing cropped. Consistent scale and camera angle across the whole set. No text, no characters, no people.

| TASK to paste | Save as |
|---|---|
| A cluster of pale yellow and cream primrose flowers with broad crinkled green leaves, on a small round grass tuft. | `world-garden-primroses.png` |
| A shaded corner planting of three tall unfurling ferns in two greens, with moss at the base and one small grey stone. | `world-garden-fern.png` |
| A small round pond with clear blue-green water, a pale stone rim, two tiny orange fish, and one lily pad with a white flower. | `world-garden-pond.png` |
| A short curved section of pale stone path lined with three small warm gold lanterns on slim posts, all lit. | `world-garden-lanterns.png` |
| A small blossom tree with a thick curved trunk and a full canopy of soft violet-pink blossom, a few petals falling. | `world-garden-blossom.png` |
| A wide horizontal sky swatch: dawn. Pale violet at the top washing down through blush pink to warm cream at the horizon, with two soft clouds. Landscape canvas 1024 × 512. | `world-sky-dawn.png` |
| A wide horizontal sky swatch: soft rain. Muted lavender-grey overcast with gentle falling rain and one paler break in the cloud. Landscape canvas 1024 × 512. | `world-sky-rain.png` |
| A wide horizontal sky swatch: deep night. Rich violet #5B3FA8 shading to near-black at the top, scattered soft white stars, one pale crescent moon. Landscape canvas 1024 × 512. | `world-sky-night.png` |
| A wide horizontal sky swatch: aurora. Deep violet night sky with sweeping ribbons of soft green and pink light, stars visible through them. Landscape canvas 1024 × 512. | `world-sky-aurora.png` |
| A cluster of five amethyst crystals of varying heights growing from a mossy stone base, mid violet with pale violet highlights, gently glowing. | `world-crystal-amethyst.png` |
| A cluster of rose quartz crystals in soft blush pink with cream highlights, growing from a pale stone base, warm and slightly translucent. | `world-crystal-rose.png` |
| A single tall clear quartz spire with two smaller shards at its base, near-white with pale violet and cream refraction, on grey stone. | `world-crystal-clear.png` |
| A hand-knitted scarf in cream and sage green with slightly uneven stitches and small tassels, folded loosely and lying flat. | `world-acc-scarf.png` |
| A small tan leather satchel with a rounded flap, a brass buckle and a shoulder strap, sitting upright. | `world-acc-satchel.png` |
| A woven flower crown of small white daisies, blush pink blossoms and green leaves, sitting as a ring. | `world-acc-crown.png` |
| A small handheld lantern with a rounded glass body, warm gold light inside, a dark metal frame and a curved carry handle. | `world-acc-lantern.png` |
| A cream-coloured card with softly rounded corners and a violet border, blank in the centre, with a small gold four-pointed star at the top. No text anywhere on it. | `world-insight-card.png` |
| A cream-coloured card with softly rounded corners and a deeper violet border, blank in the centre, with a small warm gold lantern motif at the top. No text anywhere on it. | `world-insight-hard.png` |

---

# 8. Story chapter illustrations (3)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> SET CONTEXT — Chapter header illustrations for a short gentle story told to the user in three parts. Wordless, atmospheric, no characters shown clearly.
>
> TASK — [see table]
>
> PRODUCTION REQUIREMENTS — Landscape canvas, 1024 × 576. No text. Soft focus, low contrast, room for a title to be overlaid in the upper left.

| TASK to paste | Save as |
|---|---|
| A small figure-shaped warm light travelling along a path into a dim violet forest at twilight, seen from far behind and above. The forest is soft and welcoming, not dark. | `story-ch1.png` |
| The same forest deep at night, one small warm gold lantern glowing on the ground between the tree roots, surrounded by a ring of soft light and a few violet crystals. | `story-ch2.png` |
| A clearing at dawn where two warm lights meet on a path, one larger and one smaller, with pale violet blossom overhead. Suggested, not literal. | `story-ch3.png` |

---

# 9. Milestone badges (9)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> SET CONTEXT — Badges marking things a new mother has done for herself: showing up, being honest, asking for help. They are quiet keepsakes, not trophies. No ribbons, no laurel wreaths, no medals, no numbers, no rank tiers, nothing that implies competition or a leaderboard. Each is a single symbolic object inside a soft rounded violet frame.
>
> TASK — Generate a badge showing: [see table]
>
> PRODUCTION REQUIREMENTS — Transparent background. Square canvas, 512 × 512. The badge is a soft-cornered rounded square frame in pale violet #F1EAFE with a mid violet #7355C7 border, occupying 80% of the frame, with the symbol centred inside. Consistent frame across all nine. No text, no numerals.

| TASK to paste | Save as |
|---|---|
| A single soft white star with a faint violet glow, alone in the centre of a small violet night sky. | `milestone-first-star.png` |
| A loose cluster of ten small white stars joined by very faint thin lines, forming an irregular constellation. | `milestone-ten-stars.png` |
| A dense scatter of many small white stars filling the whole frame in a soft spiral, deep violet behind. | `milestone-fifty-stars.png` |
| One small open cupped hand reaching upward, with a single warm gold light resting just above the palm. | `milestone-first-ask.png` |
| Two small open hands, one reaching up and one reaching down, almost touching, with warm gold light between them. | `milestone-five-asks.png` |
| A small clear glass jar holding five folded paper notes in cream, blush and violet, softly lit. | `milestone-honest-ten.png` |
| A small warm gold lantern glowing steadily in the middle of falling rain and lavender-grey cloud. | `milestone-showed-up-hard.png` |
| An open cream notebook with a small green seedling growing out of the centre of its pages. | `milestone-learned-five.png` |
| A tall stack of one hundred tiny smooth stones balanced into a gentle cairn, in cream, violet and grey. | `milestone-hundred.png` |

---

# 10. Celebration scenes (5)

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> SET CONTEXT — Full-bleed scenes shown once, on a birthday or a monthly mark. Warm and generous but still quiet — a small private occasion, not a party. No people, no babies, no faces. No balloons, no confetti cannons, no streamers, no numerals.
>
> TASK — [see table]
>
> PRODUCTION REQUIREMENTS — Square canvas, 1024 × 1024. No text, no numbers. Soft vignette. Composition centred with calm space at the top for a headline to be overlaid.

| TASK to paste | Save as |
|---|---|
| A small round cake with soft cream frosting, blush pink piping and one lit gold candle, on a violet table, surrounded by a few floating gold sparkles and one sprig of blossom. | `celebration-mother-birthday.png` |
| A garden at golden hour with a low bunting of small cream and violet flags strung between two blossom branches, wildflowers below, warm light through the leaves. | `celebration-child-birthday.png` |
| A single stem in a small cream vase, with a soft ring of pale violet light behind it, and a scatter of tiny gold motes marking passing time. | `celebration-month-mark.png` |
| A garden gate standing open onto a lit path, with the garden beyond in full bloom, warm gold light spilling through. Welcoming, unhurried. | `celebration-return.png` |
| The home garden bursting into spring: blossom in full bloom, fresh green shoots, first wildflowers, clear pale sky, everything freshly coloured. | `celebration-season-spring.png` |

---

# 11. App icons and splash screens

These are the only assets where the exact pixel size matters to iOS. Generate the master once, then resize.

### 11.1 — Icon master

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> TASK — A mobile app icon. A single stylised four-petalled violet flower-star mark, centred, in pale violet #F1EAFE and cream, sitting on a rich deep violet #5B3FA8 background with a very subtle radial glow behind the mark. The mark is simple enough to read clearly at 40 pixels. Two tiny gold sparkles at the upper right.
>
> PRODUCTION REQUIREMENTS — Square canvas, 1024 × 1024. Full-bleed background, no transparency, no rounded corners (iOS applies its own mask). The mark must sit entirely within the centre 66% of the canvas so it survives maskable cropping. No text, no letters.
>
> SAVE AS — `icon-master.png`

### 11.2 — Splash master

> STYLE BLOCK — Cute, bold, minimal, vibrant, empathetic mobile game art. Soft cel-shading with clean line-free edges, gentle rim light from the upper left, warm ambient bounce light from below. Bold readable silhouettes, minimal interior detail, chunky rounded forms, large expressive eyes with a single soft highlight, small simple mouth. Violet is the key colour of the world. Palette, used consistently: deep violet #5B3FA8, mid violet #7355C7, light violet #A98BE0, pale violet #F1EAFE, blush pink #F4879D, warm gold #F5C13D, sky blue #3F8FDE, cream #F6E7CE, leaf green #6FA85B, dark ink #2B2340. Modern East-Asian mobile-game influence, storybook warmth, nothing sharp or aggressive, nothing photoreal, no text, no watermark, no signature, no UI chrome. This is original character design: do not imitate, reference, or reproduce any existing game, film, or franchise character.
>
> TASK — A portrait launch screen. Deep violet #5B3FA8 at the top fading to a warm blush and cream at the bottom, with the same four-petalled violet flower-star mark from the app icon centred at 40% of the height, softly glowing, and a scatter of small stars in the upper third. Nothing else.
>
> PRODUCTION REQUIREMENTS — Portrait canvas, 1290 × 2796. No text, no logo wordmark, no character. The centre must stay simple, because this image is cropped differently on every device size.
>
> SAVE AS — `splash-master.png`

---

# 12. Conversion and installation

Run this once you have the PNG masters in `art-master/`. It produces the WebP files the app loads and the exact icon and splash sizes iOS expects.

```bash
# One-time: ImageMagick and cwebp
#   macOS:  brew install imagemagick webp
#   Ubuntu: sudo apt install imagemagick webp

cd /path/to/glow-guide
mkdir -p public/art public/icons

# 1. Every illustration -> WebP, transparency preserved, quality 88
#    (skips the two icon/splash masters, which are handled separately below)
for f in art-master/*.png; do
  name=$(basename "$f" .png)
  case "$name" in
    icon-master|splash-master) continue ;;
  esac
  cwebp -q 88 -alpha_q 100 -metadata none "$f" -o "public/art/${name}.webp"
done

# 2. App icons (4 files, from icon-master.png)
magick art-master/icon-master.png -resize 512x512 public/icons/icon-512.png
magick art-master/icon-master.png -resize 192x192 public/icons/icon-192.png
magick art-master/icon-master.png -resize 180x180 public/icons/apple-touch-icon-180.png
magick art-master/icon-master.png -resize 32x32   public/icons/icon-32.png

# 3. Maskable icon (1 file): the mark inset to 60% on the brand background
magick art-master/icon-master.png -resize 512x512 \
  -gravity center -background "#5B3FA8" -extent 640x640 \
  -resize 512x512 public/icons/icon-maskable-512.png

# 4. Apple splash screens (5 files, from splash-master.png)
magick art-master/splash-master.png -resize 1290x2796^ -gravity center -extent 1290x2796 public/icons/splash-1290x2796.png
magick art-master/splash-master.png -resize 1179x2556^ -gravity center -extent 1179x2556 public/icons/splash-1179x2556.png
magick art-master/splash-master.png -resize 1170x2532^ -gravity center -extent 1170x2532 public/icons/splash-1170x2532.png
magick art-master/splash-master.png -resize 1125x2436^ -gravity center -extent 1125x2436 public/icons/splash-1125x2436.png
magick art-master/splash-master.png -resize  828x1792^ -gravity center -extent  828x1792 public/icons/splash-828x1792.png

echo "Done. $(ls public/art | wc -l) illustrations (expect 88), $(ls public/icons | wc -l) icons (expect 10)."
```

Then run `npm run dev` and check the home screen. Anything still showing a violet placeholder with an id on it is a file that has not landed yet — the id shown is exactly the filename it wants, minus the extension.

---

# 13. Checklist

**90 PNG masters** produced from **90 generations** across **12 prompt templates** (30 of the 90 generations are the fully-written-out guide prompts in section 1; the rest come from the TASK tables in sections 2–11). Converting produces **88 WebP files** for `public/art/` and **10 PNG files** for `public/icons/`.

- [ ] 30 guide poses (5 guides × 6, sections 1.1–1.30, each fully written out)
- [ ] 1 guide selection background (2.1)
- [ ] 6 intro storyboard pages (section 3)
- [ ] 4 home world environments (section 4)
- [ ] 5 weather icons (section 5)
- [ ] 7 economy assets (section 6)
- [ ] 18 world unlock items (section 7)
- [ ] 3 story chapters (section 8)
- [ ] 9 milestone badges (section 9)
- [ ] 5 celebration scenes (section 10)

**= 88 illustration masters → 88 WebP files in `public/art/`**

- [ ] 1 icon master (11.1) → resized to 4 icon files + 1 maskable icon = 5 files
- [ ] 1 splash master (11.2) → resized to 5 splash files

**= 2 additional masters → 10 PNG files in `public/icons/`**

**Grand total: 90 PNG masters, 98 files installed into the app (88 + 10).**
