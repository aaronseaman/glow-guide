# UNIFIED_ART_STYLE_PROMPTS.md

Replaces **every** graphic in the app — the 78 already deployed and the 49 still
outstanding — with one consistent style, matching the uploaded reference image more
closely than either of the two style blocks used before this file. This supersedes the
CORE STYLE and COLLECTION STYLE blocks in `ART_ASSET_PROMPTS.md` and
`REMAINING_ASSET_PROMPTS.md`: there is now one visual world for the whole app, not two.

**What did and didn't change.** Every character's design — species, palette,
accessories, silhouette — stays exactly as already established; those are good designs
and the point of this pass is not to redesign them. What changes is purely the
*rendering style*: linework quality, shading approach, material treatment. Every
CHARACTER CANON, TASK, and PRODUCTION REQUIREMENTS line below is reused **word-for-word**
from the files already in this repo, extracted programmatically rather than retyped, to
avoid the kind of drift that crept in the one time character prompts were rewritten by
hand earlier in this project.

**Regenerating already-deployed art.** These files replace the current live ones 1-for-1
— same filenames, same purpose, new render. Once generated and converted, they simply
overwrite what's in `public/art/` today. This is a big batch — 90 masters producing 88
illustrations, plus 29 more for Collection/Summon, plus 2 icon/splash masters producing
10 files. **127 files total, from 119 individual generations.** No need to do it all at
once; swap batches into `public/art/` as they're ready. The app runs fine on a mix of old
and new art in the meantime — it just won't be visually consistent until everything's
replaced.

## How to use this

1. New ChatGPT conversation, with the reference image attached.
2. Paste this file in — whole, or section by section if context gets crowded. If working
   section by section, re-attach the reference image to each new message.
3. Save every result under its exact filename, into `art-master/`.
4. Run the conversion script in `ART_ASSET_PROMPTS.md` section 12 once a batch is ready.

---

## MASTER STYLE BLOCK

Reused in full inside every single prompt below.

> Original handcrafted fantasy mobile-game illustration in the vintage-animation storybook tradition — charming, cute, and expressive character and object design. Hand-inked outlines with confidently varied thickness: thin along highlight edges, heavier on shadow sides, never a uniform flat vector stroke. Simplified shapes built from strong, instantly-readable silhouettes. Vibrant, saturated color with deep purple #7B4FBF as the key structural accent, supported by warm gold #F5B942, coral pink #F291A8, burnt orange #E8792B, cream #F4E4C9, and warm brown #8B5E3C, with moss green #8FA34E, teal #5FBFC0 and sky blue #3E7FC4 available for environment and material variety. Glassy, faceted magical shine on crystal and gem elements; soft painterly light on wood, stone, leaf, and water materials. Warm, friendly, storybook-animation feel — charming and inviting, never childish or flat. Gentle painterly shading with a soft ambient glow, not hard cel-shaded flats and not photorealism. Subtle painted texture throughout. Polished, professional mobile-game asset quality, designed for a small iOS screen. No text, no letters, no numbers, no watermark, no signature. This is original, non-derivative design: do not imitate, reference, or reproduce any existing game's, studio's, or franchise's specific characters, logos, or proprietary artwork — style only.

---

# 1. Guide character sheets (30 files)

Five guides, six poses each. CHARACTER CANON and TASK text are unchanged from the
original build — only the style block above differs.

## Maple

### 1.1 — Maple, pose 1 of 6 (front idle)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Maple, a small moss-cloaked hedgehog, about three heads tall, standing upright on two short brown legs with rounded paw-feet. Body is a soft cream-coloured torso with a rounded belly. The back and shoulders are covered in a mossy cloak of overlapping soft green leaf-shapes in leaf green #8FA34E with darker sage tips, reading as spines from a distance but soft and pillowy up close. Two small green sprout leaves grow from the top of the head, curving forward. Face is cream, wide and round, with large dark eyes, a small dark nose, warm pink oval cheek blush, and a small open smile. Wears a moss-green scarf loosely around the neck and a small tan leather satchel on a strap across the body, hanging at the right hip. Short stubby arms. Overall read: gentle, grounded, growing.
>
> TASK — Full-body character illustration of Maple, facing the viewer straight on, standing in a relaxed idle pose, arms resting at the sides, weight even, calm friendly expression, eyes open, small closed-lip smile.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Character occupies roughly 80% of the frame height. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery, no props beyond those named in the canon. Flat even lighting suitable for compositing over different backgrounds.
>
> SAVE AS — `guide-maple-idle-front.png`

### 1.2 — Maple, pose 2 of 6 (three-quarter idle)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Maple, a small moss-cloaked hedgehog, about three heads tall, standing upright on two short brown legs with rounded paw-feet. Body is a soft cream-coloured torso with a rounded belly. The back and shoulders are covered in a mossy cloak of overlapping soft green leaf-shapes in leaf green #8FA34E with darker sage tips, reading as spines from a distance but soft and pillowy up close. Two small green sprout leaves grow from the top of the head, curving forward. Face is cream, wide and round, with large dark eyes, a small dark nose, warm pink oval cheek blush, and a small open smile. Wears a moss-green scarf loosely around the neck and a small tan leather satchel on a strap across the body, hanging at the right hip. Short stubby arms. Overall read: gentle, grounded, growing.
>
> TASK — Full-body character illustration of Maple in a three-quarter view turned slightly to the viewer's left, standing idle, one paw raised in a small friendly wave at shoulder height, head tilted very slightly, warm open-mouthed smile, eyes crinkled with warmth.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Character occupies roughly 80% of the frame height. Same scale, proportions, palette and costume as `guide-maple-idle-front.png`. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery.
>
> SAVE AS — `guide-maple-idle-three-quarter.png`

### 1.3 — Maple, pose 3 of 6 (listening)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Maple, a small moss-cloaked hedgehog, about three heads tall, standing upright on two short brown legs with rounded paw-feet. Body is a soft cream-coloured torso with a rounded belly. The back and shoulders are covered in a mossy cloak of overlapping soft green leaf-shapes in leaf green #8FA34E with darker sage tips, reading as spines from a distance but soft and pillowy up close. Two small green sprout leaves grow from the top of the head, curving forward. Face is cream, wide and round, with large dark eyes, a small dark nose, warm pink oval cheek blush, and a small open smile. Wears a moss-green scarf loosely around the neck and a small tan leather satchel on a strap across the body, hanging at the right hip. Short stubby arms. Overall read: gentle, grounded, growing.
>
> TASK — Full-body illustration of Maple sitting down on the ground, front-facing, both paws resting together in the lap, leaning very slightly forward, head tilted, eyes soft and attentive, mouth in a small gentle closed smile. The expression must read as unhurried listening — patient, not expectant, not eager. This pose appears when the user is being asked how she feels, so it must never look like it wants an answer.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Same scale, proportions, palette and costume as `guide-maple-idle-front.png`. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery.
>
> SAVE AS — `guide-maple-listening.png`

### 1.4 — Maple, pose 4 of 6 (breathing)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Maple, a small moss-cloaked hedgehog, about three heads tall, standing upright on two short brown legs with rounded paw-feet. Body is a soft cream-coloured torso with a rounded belly. The back and shoulders are covered in a mossy cloak of overlapping soft green leaf-shapes in leaf green #8FA34E with darker sage tips, reading as spines from a distance but soft and pillowy up close. Two small green sprout leaves grow from the top of the head, curving forward. Face is cream, wide and round, with large dark eyes, a small dark nose, warm pink oval cheek blush, and a small open smile. Wears a moss-green scarf loosely around the neck and a small tan leather satchel on a strap across the body, hanging at the right hip. Short stubby arms. Overall read: gentle, grounded, growing.
>
> TASK — Full-body illustration of Maple sitting cross-legged on a small round violet cushion (#B8A0D9 with a paler #F4E4C9 top face), front-facing, eyes gently closed, paws resting palm-up on the knees, face completely serene, mouth a small soft curve. A few tiny pale gold sparkle motes float around the shoulders. The pose is used behind a breathing exercise, so it must be perfectly still and symmetrical.
>
> PRODUCTION REQUIREMENTS — Single character plus the cushion only. Centred, complete silhouette, nothing cropped. Transparent background. 8% padding on all sides. Same scale, proportions, palette and costume as `guide-maple-idle-front.png`. Square canvas, 1024 × 1024. No scenery, no ground shadow.
>
> SAVE AS — `guide-maple-breathing.png`

### 1.5 — Maple, pose 5 of 6 (proud)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Maple, a small moss-cloaked hedgehog, about three heads tall, standing upright on two short brown legs with rounded paw-feet. Body is a soft cream-coloured torso with a rounded belly. The back and shoulders are covered in a mossy cloak of overlapping soft green leaf-shapes in leaf green #8FA34E with darker sage tips, reading as spines from a distance but soft and pillowy up close. Two small green sprout leaves grow from the top of the head, curving forward. Face is cream, wide and round, with large dark eyes, a small dark nose, warm pink oval cheek blush, and a small open smile. Wears a moss-green scarf loosely around the neck and a small tan leather satchel on a strap across the body, hanging at the right hip. Short stubby arms. Overall read: gentle, grounded, growing.
>
> TASK — Full-body illustration of Maple standing front-facing with both paws pressed together at the chest, shoulders lifted slightly, eyes warm and crinkled, wearing a quiet contented smile. The emotion is *quiet pride in someone else* — the way a friend looks when you tell them you managed something small. It must not read as excitement, applause, or congratulation. No jumping, no arms in the air, no confetti.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette, nothing cropped. Transparent background. 8% padding. Same scale, proportions, palette and costume as `guide-maple-idle-front.png`. Square canvas, 1024 × 1024. No scenery, no ground shadow.
>
> SAVE AS — `guide-maple-proud.png`

### 1.6 — Maple, pose 6 of 6 (celebrating)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Maple, a small moss-cloaked hedgehog, about three heads tall, standing upright on two short brown legs with rounded paw-feet. Body is a soft cream-coloured torso with a rounded belly. The back and shoulders are covered in a mossy cloak of overlapping soft green leaf-shapes in leaf green #8FA34E with darker sage tips, reading as spines from a distance but soft and pillowy up close. Two small green sprout leaves grow from the top of the head, curving forward. Face is cream, wide and round, with large dark eyes, a small dark nose, warm pink oval cheek blush, and a small open smile. Wears a moss-green scarf loosely around the neck and a small tan leather satchel on a strap across the body, hanging at the right hip. Short stubby arms. Overall read: gentle, grounded, growing.
>
> TASK — Full-body illustration of Maple celebrating: both short arms raised in a small happy cheer, up on tiptoes, eyes closed in a delighted smile, **the two head sprouts bouncing upward** as if caught mid-motion. A scatter of small violet and gold sparkle motes and two or three tiny pale petals float around. Warm and gentle — a delighted friend, not a fireworks display.
>
> PRODUCTION REQUIREMENTS — Single character plus the small floating sparkles. Centred, complete silhouette, nothing cropped at any edge including the raised arms and sparkles. Transparent background. 10% padding on all sides to accommodate the raised arms. Same scale, proportions, palette and costume as `guide-maple-idle-front.png`. Square canvas, 1024 × 1024.
>
> SAVE AS — `guide-maple-celebrating.png`


## Clover

### 1.7 — Clover, pose 1 of 6 (front idle)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Clover, a small meadow rabbit, about three heads tall, standing upright on two short legs with rounded paw-feet. Coat is soft warm white with a faint cream underbelly. Long upright ears with dusty blush pink #F291A8 inner surfaces, one ear tipping over at the top third. Round face with large dark eyes, a tiny pink nose, blush cheek ovals, and a small closed smile. Wears a short sage-green cape fastened at the throat with a small gold clasp, and a single white clover flower tucked behind the left ear. Small round fluffy tail. Short stubby arms. Overall read: quick, kind, noticing.
>
> TASK — Full-body character illustration of Clover, facing the viewer straight on, standing in a relaxed idle pose, arms resting at the sides, weight even, calm friendly expression, eyes open, small closed-lip smile.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Character occupies roughly 80% of the frame height. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery, no props beyond those named in the canon. Flat even lighting suitable for compositing over different backgrounds.
>
> SAVE AS — `guide-clover-idle-front.png`

### 1.8 — Clover, pose 2 of 6 (three-quarter idle)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Clover, a small meadow rabbit, about three heads tall, standing upright on two short legs with rounded paw-feet. Coat is soft warm white with a faint cream underbelly. Long upright ears with dusty blush pink #F291A8 inner surfaces, one ear tipping over at the top third. Round face with large dark eyes, a tiny pink nose, blush cheek ovals, and a small closed smile. Wears a short sage-green cape fastened at the throat with a small gold clasp, and a single white clover flower tucked behind the left ear. Small round fluffy tail. Short stubby arms. Overall read: quick, kind, noticing.
>
> TASK — Full-body character illustration of Clover in a three-quarter view turned slightly to the viewer's left, standing idle, one paw raised in a small friendly wave at shoulder height, head tilted very slightly, warm open-mouthed smile, eyes crinkled with warmth.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Character occupies roughly 80% of the frame height. Same scale, proportions, palette and costume as `guide-clover-idle-front.png`. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery.
>
> SAVE AS — `guide-clover-idle-three-quarter.png`

### 1.9 — Clover, pose 3 of 6 (listening)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Clover, a small meadow rabbit, about three heads tall, standing upright on two short legs with rounded paw-feet. Coat is soft warm white with a faint cream underbelly. Long upright ears with dusty blush pink #F291A8 inner surfaces, one ear tipping over at the top third. Round face with large dark eyes, a tiny pink nose, blush cheek ovals, and a small closed smile. Wears a short sage-green cape fastened at the throat with a small gold clasp, and a single white clover flower tucked behind the left ear. Small round fluffy tail. Short stubby arms. Overall read: quick, kind, noticing.
>
> TASK — Full-body illustration of Clover sitting down on the ground, front-facing, both paws resting together in the lap, leaning very slightly forward, head tilted, eyes soft and attentive, mouth in a small gentle closed smile. The expression must read as unhurried listening — patient, not expectant, not eager. This pose appears when the user is being asked how she feels, so it must never look like it wants an answer.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Same scale, proportions, palette and costume as `guide-clover-idle-front.png`. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery.
>
> SAVE AS — `guide-clover-listening.png`

### 1.10 — Clover, pose 4 of 6 (breathing)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Clover, a small meadow rabbit, about three heads tall, standing upright on two short legs with rounded paw-feet. Coat is soft warm white with a faint cream underbelly. Long upright ears with dusty blush pink #F291A8 inner surfaces, one ear tipping over at the top third. Round face with large dark eyes, a tiny pink nose, blush cheek ovals, and a small closed smile. Wears a short sage-green cape fastened at the throat with a small gold clasp, and a single white clover flower tucked behind the left ear. Small round fluffy tail. Short stubby arms. Overall read: quick, kind, noticing.
>
> TASK — Full-body illustration of Clover sitting cross-legged on a small round violet cushion (#B8A0D9 with a paler #F4E4C9 top face), front-facing, eyes gently closed, paws resting palm-up on the knees, face completely serene, mouth a small soft curve. A few tiny pale gold sparkle motes float around the shoulders. The pose is used behind a breathing exercise, so it must be perfectly still and symmetrical.
>
> PRODUCTION REQUIREMENTS — Single character plus the cushion only. Centred, complete silhouette, nothing cropped. Transparent background. 8% padding on all sides. Same scale, proportions, palette and costume as `guide-clover-idle-front.png`. Square canvas, 1024 × 1024. No scenery, no ground shadow.
>
> SAVE AS — `guide-clover-breathing.png`

### 1.11 — Clover, pose 5 of 6 (proud)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Clover, a small meadow rabbit, about three heads tall, standing upright on two short legs with rounded paw-feet. Coat is soft warm white with a faint cream underbelly. Long upright ears with dusty blush pink #F291A8 inner surfaces, one ear tipping over at the top third. Round face with large dark eyes, a tiny pink nose, blush cheek ovals, and a small closed smile. Wears a short sage-green cape fastened at the throat with a small gold clasp, and a single white clover flower tucked behind the left ear. Small round fluffy tail. Short stubby arms. Overall read: quick, kind, noticing.
>
> TASK — Full-body illustration of Clover standing front-facing with both paws pressed together at the chest, shoulders lifted slightly, eyes warm and crinkled, wearing a quiet contented smile. The emotion is *quiet pride in someone else* — the way a friend looks when you tell them you managed something small. It must not read as excitement, applause, or congratulation. No jumping, no arms in the air, no confetti.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette, nothing cropped. Transparent background. 8% padding. Same scale, proportions, palette and costume as `guide-clover-idle-front.png`. Square canvas, 1024 × 1024. No scenery, no ground shadow.
>
> SAVE AS — `guide-clover-proud.png`

### 1.12 — Clover, pose 6 of 6 (celebrating)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Clover, a small meadow rabbit, about three heads tall, standing upright on two short legs with rounded paw-feet. Coat is soft warm white with a faint cream underbelly. Long upright ears with dusty blush pink #F291A8 inner surfaces, one ear tipping over at the top third. Round face with large dark eyes, a tiny pink nose, blush cheek ovals, and a small closed smile. Wears a short sage-green cape fastened at the throat with a small gold clasp, and a single white clover flower tucked behind the left ear. Small round fluffy tail. Short stubby arms. Overall read: quick, kind, noticing.
>
> TASK — Full-body illustration of Clover celebrating: both short arms raised in a small happy cheer, up on tiptoes, eyes closed in a delighted smile, **both long ears lifting excitedly upward, including the one that normally tips over**, as if caught mid-bounce. A scatter of small violet and gold sparkle motes and two or three tiny pale petals float around. Warm and gentle — a delighted friend, not a fireworks display.
>
> PRODUCTION REQUIREMENTS — Single character plus the small floating sparkles. Centred, complete silhouette, nothing cropped at any edge including the raised arms, lifted ears and sparkles. Transparent background. 10% padding on all sides to accommodate the raised arms and ears. Same scale, proportions, palette and costume as `guide-clover-idle-front.png`. Square canvas, 1024 × 1024.
>
> SAVE AS — `guide-clover-celebrating.png`


## Juniper

### 1.13 — Juniper, pose 1 of 6 (front idle)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Juniper, a small ember fox, about three heads tall, standing upright on two short legs with dark rounded paw-feet. Coat is warm burnt orange #E8792B with a cream muzzle, cream chest and cream tail tip. Large bushy tail curling up behind. Pointed ears with dark tips and warm cream inner surfaces. Round face with large dark eyes, a small dark nose, faint blush cheeks and a small confident closed smile with one corner slightly higher. Wears a deep violet #7B4FBF travelling coat with a warm gold #F5B942 trim at the collar and cuffs. Short stubby arms. Overall read: direct, warm, wry.
>
> TASK — Full-body character illustration of Juniper, facing the viewer straight on, standing in a relaxed idle pose, arms resting at the sides, weight even, calm friendly expression, eyes open, small closed-lip smile.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Character occupies roughly 80% of the frame height. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery, no props beyond those named in the canon. Flat even lighting suitable for compositing over different backgrounds.
>
> SAVE AS — `guide-juniper-idle-front.png`

### 1.14 — Juniper, pose 2 of 6 (three-quarter idle)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Juniper, a small ember fox, about three heads tall, standing upright on two short legs with dark rounded paw-feet. Coat is warm burnt orange #E8792B with a cream muzzle, cream chest and cream tail tip. Large bushy tail curling up behind. Pointed ears with dark tips and warm cream inner surfaces. Round face with large dark eyes, a small dark nose, faint blush cheeks and a small confident closed smile with one corner slightly higher. Wears a deep violet #7B4FBF travelling coat with a warm gold #F5B942 trim at the collar and cuffs. Short stubby arms. Overall read: direct, warm, wry.
>
> TASK — Full-body character illustration of Juniper in a three-quarter view turned slightly to the viewer's left, standing idle, one paw raised in a small friendly wave at shoulder height, head tilted very slightly, warm open-mouthed smile, eyes crinkled with warmth.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Character occupies roughly 80% of the frame height. Same scale, proportions, palette and costume as `guide-juniper-idle-front.png`. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery.
>
> SAVE AS — `guide-juniper-idle-three-quarter.png`

### 1.15 — Juniper, pose 3 of 6 (listening)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Juniper, a small ember fox, about three heads tall, standing upright on two short legs with dark rounded paw-feet. Coat is warm burnt orange #E8792B with a cream muzzle, cream chest and cream tail tip. Large bushy tail curling up behind. Pointed ears with dark tips and warm cream inner surfaces. Round face with large dark eyes, a small dark nose, faint blush cheeks and a small confident closed smile with one corner slightly higher. Wears a deep violet #7B4FBF travelling coat with a warm gold #F5B942 trim at the collar and cuffs. Short stubby arms. Overall read: direct, warm, wry.
>
> TASK — Full-body illustration of Juniper sitting down on the ground, front-facing, both paws resting together in the lap, leaning very slightly forward, head tilted, eyes soft and attentive, mouth in a small gentle closed smile. The expression must read as unhurried listening — patient, not expectant, not eager. This pose appears when the user is being asked how she feels, so it must never look like it wants an answer.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Same scale, proportions, palette and costume as `guide-juniper-idle-front.png`. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery.
>
> SAVE AS — `guide-juniper-listening.png`

### 1.16 — Juniper, pose 4 of 6 (breathing)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Juniper, a small ember fox, about three heads tall, standing upright on two short legs with dark rounded paw-feet. Coat is warm burnt orange #E8792B with a cream muzzle, cream chest and cream tail tip. Large bushy tail curling up behind. Pointed ears with dark tips and warm cream inner surfaces. Round face with large dark eyes, a small dark nose, faint blush cheeks and a small confident closed smile with one corner slightly higher. Wears a deep violet #7B4FBF travelling coat with a warm gold #F5B942 trim at the collar and cuffs. Short stubby arms. Overall read: direct, warm, wry.
>
> TASK — Full-body illustration of Juniper sitting cross-legged on a small round violet cushion (#B8A0D9 with a paler #F4E4C9 top face), front-facing, eyes gently closed, paws resting palm-up on the knees, tail curled calmly around one side, face completely serene, mouth a small soft curve. A few tiny pale gold sparkle motes float around the shoulders. The pose is used behind a breathing exercise, so it must be perfectly still and symmetrical.
>
> PRODUCTION REQUIREMENTS — Single character plus the cushion only. Centred, complete silhouette, nothing cropped. Transparent background. 8% padding on all sides. Same scale, proportions, palette and costume as `guide-juniper-idle-front.png`. Square canvas, 1024 × 1024. No scenery, no ground shadow.
>
> SAVE AS — `guide-juniper-breathing.png`

### 1.17 — Juniper, pose 5 of 6 (proud)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Juniper, a small ember fox, about three heads tall, standing upright on two short legs with dark rounded paw-feet. Coat is warm burnt orange #E8792B with a cream muzzle, cream chest and cream tail tip. Large bushy tail curling up behind. Pointed ears with dark tips and warm cream inner surfaces. Round face with large dark eyes, a small dark nose, faint blush cheeks and a small confident closed smile with one corner slightly higher. Wears a deep violet #7B4FBF travelling coat with a warm gold #F5B942 trim at the collar and cuffs. Short stubby arms. Overall read: direct, warm, wry.
>
> TASK — Full-body illustration of Juniper standing front-facing with both paws pressed together at the chest, shoulders lifted slightly, eyes warm and crinkled, wearing a quiet contented smile. The emotion is *quiet pride in someone else* — the way a friend looks when you tell them you managed something small. It must not read as excitement, applause, or congratulation. No jumping, no arms in the air, no confetti.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette, nothing cropped. Transparent background. 8% padding. Same scale, proportions, palette and costume as `guide-juniper-idle-front.png`. Square canvas, 1024 × 1024. No scenery, no ground shadow.
>
> SAVE AS — `guide-juniper-proud.png`

### 1.18 — Juniper, pose 6 of 6 (celebrating)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Juniper, a small ember fox, about three heads tall, standing upright on two short legs with dark rounded paw-feet. Coat is warm burnt orange #E8792B with a cream muzzle, cream chest and cream tail tip. Large bushy tail curling up behind. Pointed ears with dark tips and warm cream inner surfaces. Round face with large dark eyes, a small dark nose, faint blush cheeks and a small confident closed smile with one corner slightly higher. Wears a deep violet #7B4FBF travelling coat with a warm gold #F5B942 trim at the collar and cuffs. Short stubby arms. Overall read: direct, warm, wry.
>
> TASK — Full-body illustration of Juniper celebrating: both short arms raised in a small happy cheer, up on tiptoes, eyes closed in a delighted smile, **the large bushy tail flicking up mid-air behind**, as if caught mid-motion. A scatter of small violet and gold sparkle motes and two or three tiny pale petals float around. Warm and gentle — a delighted friend, not a fireworks display.
>
> PRODUCTION REQUIREMENTS — Single character plus the small floating sparkles. Centred, complete silhouette, nothing cropped at any edge including the raised arms, flicked tail and sparkles. Transparent background. 10% padding on all sides to accommodate the raised arms and tail. Same scale, proportions, palette and costume as `guide-juniper-idle-front.png`. Square canvas, 1024 × 1024.
>
> SAVE AS — `guide-juniper-celebrating.png`


## Moss

### 1.19 — Moss, pose 1 of 6 (front idle)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Moss, a small lantern bear, about two and a half heads tall and noticeably rounder and heavier than the other guides. Coat is soft warm brown #8B5E3C with a paler cream muzzle and belly. Small rounded ears. Round face with large calm dark eyes set slightly wide apart, a broad dark nose, blush cheeks and a small closed contented smile. Wears a thick cream knitted scarf wound twice around the neck. Carries a small warm gold #F5B942 lantern with a soft glow, held low in the right paw. Short thick arms, slow heavy stance. Overall read: patient, solid, unhurried.
>
> TASK — Full-body character illustration of Moss, facing the viewer straight on, standing in a relaxed idle pose, the lantern held low and steady in the right paw, left arm resting at the side, weight even, calm friendly expression, eyes open, small closed-lip smile.
>
> PRODUCTION REQUIREMENTS — Single character plus the lantern he carries. Centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Character occupies roughly 80% of the frame height. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery, no props beyond those named in the canon. Flat even lighting suitable for compositing over different backgrounds.
>
> SAVE AS — `guide-moss-idle-front.png`

### 1.20 — Moss, pose 2 of 6 (three-quarter idle)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Moss, a small lantern bear, about two and a half heads tall and noticeably rounder and heavier than the other guides. Coat is soft warm brown #8B5E3C with a paler cream muzzle and belly. Small rounded ears. Round face with large calm dark eyes set slightly wide apart, a broad dark nose, blush cheeks and a small closed contented smile. Wears a thick cream knitted scarf wound twice around the neck. Carries a small warm gold #F5B942 lantern with a soft glow, held low in the right paw. Short thick arms, slow heavy stance. Overall read: patient, solid, unhurried.
>
> TASK — Full-body character illustration of Moss in a three-quarter view turned slightly to the viewer's left, standing idle, the lantern still held low in the right paw, the left paw raised in a small friendly wave at shoulder height, head tilted very slightly, warm open-mouthed smile, eyes crinkled with warmth.
>
> PRODUCTION REQUIREMENTS — Single character plus the lantern, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Character occupies roughly 80% of the frame height. Same scale, proportions, palette and costume as `guide-moss-idle-front.png`. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery.
>
> SAVE AS — `guide-moss-idle-three-quarter.png`

### 1.21 — Moss, pose 3 of 6 (listening)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Moss, a small lantern bear, about two and a half heads tall and noticeably rounder and heavier than the other guides. Coat is soft warm brown #8B5E3C with a paler cream muzzle and belly. Small rounded ears. Round face with large calm dark eyes set slightly wide apart, a broad dark nose, blush cheeks and a small closed contented smile. Wears a thick cream knitted scarf wound twice around the neck. Carries a small warm gold #F5B942 lantern with a soft glow, held low in the right paw. Short thick arms, slow heavy stance. Overall read: patient, solid, unhurried.
>
> TASK — Full-body illustration of Moss sitting down on the ground, front-facing, the lantern resting on the ground beside him still glowing, both paws resting together in the lap, leaning very slightly forward, head tilted, eyes soft and attentive, mouth in a small gentle closed smile. The expression must read as unhurried listening — patient, not expectant, not eager. This pose appears when the user is being asked how she feels, so it must never look like it wants an answer.
>
> PRODUCTION REQUIREMENTS — Single character plus the lantern beside him, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Same scale, proportions, palette and costume as `guide-moss-idle-front.png`. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery.
>
> SAVE AS — `guide-moss-listening.png`

### 1.22 — Moss, pose 4 of 6 (breathing)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Moss, a small lantern bear, about two and a half heads tall and noticeably rounder and heavier than the other guides. Coat is soft warm brown #8B5E3C with a paler cream muzzle and belly. Small rounded ears. Round face with large calm dark eyes set slightly wide apart, a broad dark nose, blush cheeks and a small closed contented smile. Wears a thick cream knitted scarf wound twice around the neck. Carries a small warm gold #F5B942 lantern with a soft glow, held low in the right paw. Short thick arms, slow heavy stance. Overall read: patient, solid, unhurried.
>
> TASK — Full-body illustration of Moss sitting cross-legged on a small round violet cushion (#B8A0D9 with a paler #F4E4C9 top face), front-facing, the lantern set on the cushion beside him still glowing softly, eyes gently closed, both paws resting palm-up on the knees, face completely serene, mouth a small soft curve. A few tiny pale gold sparkle motes float around the shoulders. The pose is used behind a breathing exercise, so it must be perfectly still and symmetrical.
>
> PRODUCTION REQUIREMENTS — Single character plus the cushion and lantern only. Centred, complete silhouette, nothing cropped. Transparent background. 8% padding on all sides. Same scale, proportions, palette and costume as `guide-moss-idle-front.png`. Square canvas, 1024 × 1024. No scenery, no ground shadow.
>
> SAVE AS — `guide-moss-breathing.png`

### 1.23 — Moss, pose 5 of 6 (proud)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Moss, a small lantern bear, about two and a half heads tall and noticeably rounder and heavier than the other guides. Coat is soft warm brown #8B5E3C with a paler cream muzzle and belly. Small rounded ears. Round face with large calm dark eyes set slightly wide apart, a broad dark nose, blush cheeks and a small closed contented smile. Wears a thick cream knitted scarf wound twice around the neck. Carries a small warm gold #F5B942 lantern with a soft glow, held low in the right paw. Short thick arms, slow heavy stance. Overall read: patient, solid, unhurried.
>
> TASK — Full-body illustration of Moss standing front-facing, the lantern hooked over one forearm, both paws pressed together at the chest, shoulders lifted slightly, eyes warm and crinkled, wearing a quiet contented smile. The emotion is *quiet pride in someone else* — the way a friend looks when you tell them you managed something small. It must not read as excitement, applause, or congratulation. No jumping, no arms in the air, no confetti.
>
> PRODUCTION REQUIREMENTS — Single character plus the lantern, centred, complete silhouette, nothing cropped. Transparent background. 8% padding. Same scale, proportions, palette and costume as `guide-moss-idle-front.png`. Square canvas, 1024 × 1024. No scenery, no ground shadow.
>
> SAVE AS — `guide-moss-proud.png`

### 1.24 — Moss, pose 6 of 6 (celebrating)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Moss, a small lantern bear, about two and a half heads tall and noticeably rounder and heavier than the other guides. Coat is soft warm brown #8B5E3C with a paler cream muzzle and belly. Small rounded ears. Round face with large calm dark eyes set slightly wide apart, a broad dark nose, blush cheeks and a small closed contented smile. Wears a thick cream knitted scarf wound twice around the neck. Carries a small warm gold #F5B942 lantern with a soft glow, held low in the right paw. Short thick arms, slow heavy stance. Overall read: patient, solid, unhurried.
>
> TASK — Full-body illustration of Moss celebrating: **the lantern raised high overhead in the right paw, glowing brighter**, the left arm raised in a small happy gesture, up on his toes as far as his heavy build allows, eyes closed in a delighted smile, ear tufts perking upward. A scatter of small violet and gold sparkle motes and two or three tiny pale petals float around. Warm and gentle — a delighted friend, not a fireworks display.
>
> PRODUCTION REQUIREMENTS — Single character plus lantern and small floating sparkles. Centred, complete silhouette, nothing cropped at any edge including the raised lantern arm and sparkles. Transparent background. 10% padding on all sides to accommodate the raised arm. Same scale, proportions, palette and costume as `guide-moss-idle-front.png`. Square canvas, 1024 × 1024.
>
> SAVE AS — `guide-moss-celebrating.png`


## Sora

### 1.25 — Sora, pose 1 of 6 (front idle)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Sora, a small night owl, about two and a half heads tall, standing upright on two small sturdy talon-feet. Plumage is mid violet #8F6BC9 across the back and wings, shading to pale violet #F4E4C9 on the face disc and chest. Small feather tufts at the top of the head. Large round dark eyes with a single soft highlight each, a small warm gold #F5B942 beak, and faint blush on the face disc. Wings read as soft rounded arms rather than feathered limbs. Wears a deep violet hooded shoulder-cloak with a scattering of tiny gold star motifs, hood down. Overall read: quiet, watchful, awake at odd hours.
>
> TASK — Full-body character illustration of Sora, facing the viewer straight on, standing in a relaxed idle pose, wing-arms resting at the sides, weight even, calm friendly expression, eyes open, small closed-beak smile.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Character occupies roughly 80% of the frame height. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery, no props beyond those named in the canon. Flat even lighting suitable for compositing over different backgrounds.
>
> SAVE AS — `guide-sora-idle-front.png`

### 1.26 — Sora, pose 2 of 6 (three-quarter idle)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Sora, a small night owl, about two and a half heads tall, standing upright on two small sturdy talon-feet. Plumage is mid violet #8F6BC9 across the back and wings, shading to pale violet #F4E4C9 on the face disc and chest. Small feather tufts at the top of the head. Large round dark eyes with a single soft highlight each, a small warm gold #F5B942 beak, and faint blush on the face disc. Wings read as soft rounded arms rather than feathered limbs. Wears a deep violet hooded shoulder-cloak with a scattering of tiny gold star motifs, hood down. Overall read: quiet, watchful, awake at odd hours.
>
> TASK — Full-body character illustration of Sora in a three-quarter view turned slightly to the viewer's left, standing idle, one wing-arm raised in a small friendly wave at shoulder height, head tilted very slightly, warm open-beak smile, eyes crinkled with warmth.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Character occupies roughly 80% of the frame height. Same scale, proportions, palette and costume as `guide-sora-idle-front.png`. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery.
>
> SAVE AS — `guide-sora-idle-three-quarter.png`

### 1.27 — Sora, pose 3 of 6 (listening)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Sora, a small night owl, about two and a half heads tall, standing upright on two small sturdy talon-feet. Plumage is mid violet #8F6BC9 across the back and wings, shading to pale violet #F4E4C9 on the face disc and chest. Small feather tufts at the top of the head. Large round dark eyes with a single soft highlight each, a small warm gold #F5B942 beak, and faint blush on the face disc. Wings read as soft rounded arms rather than feathered limbs. Wears a deep violet hooded shoulder-cloak with a scattering of tiny gold star motifs, hood down. Overall read: quiet, watchful, awake at odd hours.
>
> TASK — Full-body illustration of Sora sitting down on the ground, front-facing, both wing-arms resting together in the lap, leaning very slightly forward, head tilted, eyes soft and attentive, beak closed in a small gentle line. The expression must read as unhurried listening — patient, not expectant, not eager. This pose appears when the user is being asked how she feels, so it must never look like it wants an answer.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette with nothing cropped or clipped at any edge. Transparent background. Leave 8% empty padding on all four sides. Same scale, proportions, palette and costume as `guide-sora-idle-front.png`. Square canvas, 1024 × 1024. No ground shadow, no platform, no scenery.
>
> SAVE AS — `guide-sora-listening.png`

### 1.28 — Sora, pose 4 of 6 (breathing)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Sora, a small night owl, about two and a half heads tall, standing upright on two small sturdy talon-feet. Plumage is mid violet #8F6BC9 across the back and wings, shading to pale violet #F4E4C9 on the face disc and chest. Small feather tufts at the top of the head. Large round dark eyes with a single soft highlight each, a small warm gold #F5B942 beak, and faint blush on the face disc. Wings read as soft rounded arms rather than feathered limbs. Wears a deep violet hooded shoulder-cloak with a scattering of tiny gold star motifs, hood down. Overall read: quiet, watchful, awake at odd hours.
>
> TASK — Full-body illustration of Sora sitting cross-legged on a small round violet cushion (#B8A0D9 with a paler #F4E4C9 top face), front-facing, eyes gently closed, wing-arms resting folded on the knees, face completely serene. A few tiny pale gold sparkle motes float around the shoulders. The pose is used behind a breathing exercise, so it must be perfectly still and symmetrical.
>
> PRODUCTION REQUIREMENTS — Single character plus the cushion only. Centred, complete silhouette, nothing cropped. Transparent background. 8% padding on all sides. Same scale, proportions, palette and costume as `guide-sora-idle-front.png`. Square canvas, 1024 × 1024. No scenery, no ground shadow.
>
> SAVE AS — `guide-sora-breathing.png`

### 1.29 — Sora, pose 5 of 6 (proud)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Sora, a small night owl, about two and a half heads tall, standing upright on two small sturdy talon-feet. Plumage is mid violet #8F6BC9 across the back and wings, shading to pale violet #F4E4C9 on the face disc and chest. Small feather tufts at the top of the head. Large round dark eyes with a single soft highlight each, a small warm gold #F5B942 beak, and faint blush on the face disc. Wings read as soft rounded arms rather than feathered limbs. Wears a deep violet hooded shoulder-cloak with a scattering of tiny gold star motifs, hood down. Overall read: quiet, watchful, awake at odd hours.
>
> TASK — Full-body illustration of Sora standing front-facing with both wing-arms pressed together at the chest, shoulders lifted slightly, eyes warm and crinkled, wearing a quiet contented expression. The emotion is *quiet pride in someone else* — the way a friend looks when you tell them you managed something small. It must not read as excitement, applause, or congratulation. No jumping, no arms in the air, no confetti.
>
> PRODUCTION REQUIREMENTS — Single character, centred, complete silhouette, nothing cropped. Transparent background. 8% padding. Same scale, proportions, palette and costume as `guide-sora-idle-front.png`. Square canvas, 1024 × 1024. No scenery, no ground shadow.
>
> SAVE AS — `guide-sora-proud.png`

### 1.30 — Sora, pose 6 of 6 (celebrating)

> [MASTER STYLE BLOCK]
>
> CHARACTER CANON — Sora, a small night owl, about two and a half heads tall, standing upright on two small sturdy talon-feet. Plumage is mid violet #8F6BC9 across the back and wings, shading to pale violet #F4E4C9 on the face disc and chest. Small feather tufts at the top of the head. Large round dark eyes with a single soft highlight each, a small warm gold #F5B942 beak, and faint blush on the face disc. Wings read as soft rounded arms rather than feathered limbs. Wears a deep violet hooded shoulder-cloak with a scattering of tiny gold star motifs, hood down. Overall read: quiet, watchful, awake at odd hours.
>
> TASK — Full-body illustration of Sora celebrating: **both wing-arms spread outward and slightly raised, small head tufts lifting upward**, up on tiptoes, eyes closed in a delighted expression, as if caught mid-motion. A scatter of small violet and gold sparkle motes and two or three tiny pale petals float around. Warm and gentle — a delighted friend, not a fireworks display.
>
> PRODUCTION REQUIREMENTS — Single character plus the small floating sparkles. Centred, complete silhouette, nothing cropped at any edge including the spread wing-arms and sparkles. Transparent background. 10% padding on all sides to accommodate the spread wings. Same scale, proportions, palette and costume as `guide-sora-idle-front.png`. Square canvas, 1024 × 1024.
>
> SAVE AS — `guide-sora-celebrating.png`

---

# 2. Guide selection board

### 2.1 — Selection board background

> [MASTER STYLE BLOCK]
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

> [MASTER STYLE BLOCK]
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

> [MASTER STYLE BLOCK]
>
> SCENE CANON — A small enclosed garden seen from a slight three-quarter elevated angle, as a cosy diorama. Left third: a low mossy stone wall with ferns at its base. Centre: an open grassy clearing with a curved pale stone path running from lower left to centre right. Right third: a single blossom tree with a thick curved trunk. Foreground lower edge: a scatter of small wildflowers in white, blush pink and gold. Mid-distance behind the clearing: soft rolling hills fading into haze. A cluster of three small violet amethyst crystals sits at the base of the tree. The clearing at centre-left must stay open and uncluttered — a character stands there.
>
> TASK — [see table]
>
> PRODUCTION REQUIREMENTS — Landscape canvas, 1536 × 1024. No characters, no people, no animals, no text. Detail kept soft and low-contrast so UI can sit over the top. The lower-left clearing must remain empty.

| TASK to paste | Save as |
|---|---|
| Render the scene canon in early morning light: pale blue-violet sky, low warm sun from the left, long soft shadows, dew highlights, cool blue in the shadows. | `world-home-morning.png` |
| Render the scene canon at midday: bright clear sky blue #3E7FC4 at the top fading paler at the horizon, high sun, short shadows, fully saturated greens, warm and open. | `world-home-afternoon.png` |
| Render the scene canon at golden hour: warm amber and blush sky, long low light from the right, gold rim-light on the tree and wall, deep violet shadows. | `world-home-evening.png` |
| Render the scene canon at night: deep violet #7B4FBF sky with soft white stars, cool moonlight, the amethyst crystals glowing gently, warm gold light from small lanterns along the path. Calm, safe, not gloomy. | `world-home-night.png` |

---

# 5. Weather icons (5)

One prompt produces the full set. Ask for them one at a time if the model struggles to keep the sizing consistent.

> [MASTER STYLE BLOCK]
>
> SET CONTEXT — Five weather icons that a woman taps to say how she is feeling today. They are emotional weather, not a forecast, and none of them may look like a warning or an alarm. The heavy and stormy icons especially must feel held and soft, never threatening. All five share one visual system: a single chunky rounded symbol, front-on, no perspective, no ground, filling the same proportion of the frame so they line up in a row.
>
> TASK — Generate this icon: [see table]
>
> PRODUCTION REQUIREMENTS — Transparent background. Square canvas, 512 × 512. Symbol occupies 76% of the frame, centred, complete, nothing cropped. No text, no border, no container shape, no drop shadow.

| TASK to paste | Save as |
|---|---|
| A warm gold #F5B942 sun with eight short rounded rays and a soft cream inner glow. Open and generous. | `weather-bright.png` |
| A small pale cream cloud with a warm gold sun peeking from behind its upper right. Gentle and mild. | `weather-soft.png` |
| A single plump lavender-grey cloud, slightly heavier at the base, with a soft violet underside. No rain, no face. Weight without menace. | `weather-heavy.png` |
| A mid-violet cloud with three soft rounded rain drops below it and one small rounded gold lightning shape. The lightning must be soft-cornered and warm gold, never sharp or white. | `weather-stormy.png` |
| A pale violet-grey six-armed snowflake with thick rounded arms and a soft cream centre. Still, quiet, muted. | `weather-numb.png` |

---

# 6. Economy assets

Same preamble for all. These are the only assets in the app allowed to look shiny.

> [MASTER STYLE BLOCK]
>
> SET CONTEXT — Reward objects for a gentle, non-exploitative app. They should feel like small handmade gifts, not casino prizes. Warm, tactile, softly lit. Nothing flashing, nothing metallic-chrome, no rays bursting outward, no price tags, no currency symbols.
>
> TASK — [see table]
>
> PRODUCTION REQUIREMENTS — Transparent background. Square canvas, 512 × 512 unless stated otherwise. Object occupies 78% of the frame, centred, complete, nothing cropped. Three-quarter view, soft top-left key light, warm bounce below. No text, no numerals.

| TASK to paste | Save as |
|---|---|
| A single thick round warm gold #F5B942 coin, three-quarter view, with a simple embossed four-pointed star on its face and a soft cream rim highlight. Chunky and rounded, not thin. | `econ-coin.png` |
| A single faceted violet gem, an elongated hexagonal crystal in mid violet #8F6BC9 with pale violet #F4E4C9 highlights on the upper facets and a deeper #7B4FBF core. Two tiny sparkle motes beside it. | `econ-gem.png` |
| A small closed wooden chest with a rounded lid, warm brown timber, pale violet metal banding and a small gold clasp. Softly worn, handmade. Closed and still. | `econ-chest-small.png` |
| A larger closed wooden chest with a domed lid, richer timber, deep violet banding, gold corner fittings, a small amethyst set into the lid. Closed and still, no glow escaping, no light beams. | `econ-chest-large.png` |
| A small cluster of five soft sparkle motes in warm gold and pale violet, four-pointed star shapes of varying size, loosely scattered. Used as a decorative overlay. | `econ-sparkles.png` |
| A small wrapped gift: a soft cream box with a violet ribbon tied in a slightly imperfect bow, and one sprig of green leaf tucked under the ribbon. | `econ-gift.png` |
| A single soft white five-pointed star with rounded points and a faint violet glow, used to represent one permanent check-in. Simple and calm. | `econ-star.png` |

---

# 7. World unlock items (18)

Same preamble for all eighteen. These are the things bought in the shop and dropped from chests.

> [MASTER STYLE BLOCK]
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
| A wide horizontal sky swatch: deep night. Rich violet #7B4FBF shading to near-black at the top, scattered soft white stars, one pale crescent moon. Landscape canvas 1024 × 512. | `world-sky-night.png` |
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

> [MASTER STYLE BLOCK]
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

> [MASTER STYLE BLOCK]
>
> SET CONTEXT — Badges marking things a new mother has done for herself: showing up, being honest, asking for help. They are quiet keepsakes, not trophies. No ribbons, no laurel wreaths, no medals, no numbers, no rank tiers, nothing that implies competition or a leaderboard. Each is a single symbolic object inside a soft rounded violet frame.
>
> TASK — Generate a badge showing: [see table]
>
> PRODUCTION REQUIREMENTS — Transparent background. Square canvas, 512 × 512. The badge is a soft-cornered rounded square frame in pale violet #F4E4C9 with a mid violet #8F6BC9 border, occupying 80% of the frame, with the symbol centred inside. Consistent frame across all nine. No text, no numerals.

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

> [MASTER STYLE BLOCK]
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

---

# 12. Collection & Summon (29 files)

Split into two priority tiers. **2A is load-bearing** — these 13 files are what `Collection.tsx` and `Summon.tsx` actually render right now; without them those two screens are almost entirely placeholder tiles. **2B is queued** — planned, referenced in the data model (every card already has a `familySlot`, every activity a `rarity`), but no screen renders them yet. Generate 2A first.

## 12A — Active (13 files, generate these first)

### 12.1 — `gacha-bg-scene.png`

> [COLLECTION STYLE block]
>
> TASK — Atmospheric purple-to-cream gradient sky background, faint floating gold motes, distant out-of-focus fantasy rooftops/spires at the bottom edge only. Centre 70% must stay low-contrast/uncluttered — UI sits on top of it.
>
> PRODUCTION REQUIREMENTS — Landscape canvas, 1536 × 1024. No transparency needed (full-bleed backdrop). No characters, no text.
>
> SAVE AS — `gacha-bg-scene.png`

### 12.2–2.5 — Card frames (four files)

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

### 12.6 — `chest-closed.png`

> [COLLECTION STYLE block]
>
> TASK — A sturdy wooden treasure chest, closed, gold metal banding and corner fittings, a purple gem in the front clasp, on a small stone platform, three-quarter view, warm even lighting.
>
> PRODUCTION REQUIREMENTS — Square canvas, 640 × 640. Transparent background. Complete silhouette, 8% padding on all sides. No text.
>
> SAVE AS — `chest-closed.png`

### 12.7 — `chest-open.png`

> [COLLECTION STYLE block]
>
> TASK — The exact same chest as 2.6, lid fully open, warm golden light spilling up and out, a few loose gold sparkle motes above the opening. Interior is a bright warm glow with nothing visible inside — the revealed card composites on top separately in code. Same proportions, camera angle and scale as `chest-closed.png` so the two crossfade convincingly during the opening animation.
>
> PRODUCTION REQUIREMENTS — Square canvas, 640 × 640. Transparent background. No text.
>
> SAVE AS — `chest-open.png`

### 12.8 — `lock-padlock.png`

> [COLLECTION STYLE block]
>
> TASK — A simple, bold, rounded padlock icon in warm gold, hand-inked outline, centered — sits over a locked card.
>
> PRODUCTION REQUIREMENTS — Square canvas, 96 × 96. Transparent background. Centered, complete silhouette. No text.
>
> SAVE AS — `lock-padlock.png`

### 12.9 — `pity-meter-frame.png`

> [COLLECTION STYLE block]
>
> TASK — A slim horizontal progress-track frame: a rounded-rect gold-bordered channel with five small faceted-gem notches evenly spaced along its length, outline-only/unfilled. The track's interior stays transparent — the actual progress fill is added separately in code.
>
> PRODUCTION REQUIREMENTS — Landscape canvas, 600 × 60. Transparent background, including the track interior. No text.
>
> SAVE AS — `pity-meter-frame.png`

### 12.10 — `ribbon-banner-plain.png`

> [COLLECTION STYLE block]
>
> TASK — A small gold ribbon banner with two swallow-tail ends, angled as if pinned to a card corner, solid gold with a thin darker-gold outline and a subtle fold-shadow. Completely blank in the centre — the word "New" is added separately in code, never baked into the image.
>
> PRODUCTION REQUIREMENTS — Landscape canvas, 400 × 140. Transparent background. No text of any kind.
>
> SAVE AS — `ribbon-banner-plain.png`

### 12.11–2.13 — Reveal effects (three files)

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

## 12B — Queued (16 files, no screen renders these yet — generate whenever, no rush)

### 12.14 — `card-back.png`

> [COLLECTION STYLE block]
>
> TASK — A face-down collectible card back: solid deep purple #7B4FBF field, thin gold border matching the card-frame family, a small centred gold four-point-star-in-circle emblem, fully symmetrical.
>
> PRODUCTION REQUIREMENTS — Portrait canvas, 512 × 720. Solid — no transparency. No text.
>
> SAVE AS — `card-back.png`

### 12.15–2.18 — Rarity corner gems (four files)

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

### 12.19 — `lock-scrim.png`

> [COLLECTION STYLE block]
>
> TASK — A soft, even dark-purple translucent tint shaped to match the card frame's rounded-rectangle silhouette exactly, slightly darker toward the edges — sits over a face-down card to show it's locked.
>
> PRODUCTION REQUIREMENTS — Portrait canvas, 512 × 720, matching the card frame proportions. Semi-transparent throughout (not fully opaque), fully transparent outside the card shape. No text.
>
> SAVE AS — `lock-scrim.png`

### 12.20 — `collection-empty-state.png`

> [COLLECTION STYLE block]
>
> TASK — A gentle, inviting illustration for an empty collection: an open, empty treasure chest on parchment, a few gold sparkle motes drifting above it — suggesting anticipation, not absence. Warm and hopeful, not sad or lacking.
>
> PRODUCTION REQUIREMENTS — Square canvas, 480 × 480. Transparent background. Centered, generous padding. No text.
>
> SAVE AS — `collection-empty-state.png`

### 12.21–2.24 — Family-slot badges (four files)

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

### 12.25–2.26 — Primary button surface (two files)

> [COLLECTION STYLE block]
>
> TASK — A chunky rounded-rectangle button surface: warm gold gradient fill, darker gold-brown border, subtle top-edge highlight suggesting a soft bevel. No icon, no text — a reusable surface only, for the Pull/Open/Collect buttons. Generate two versions: (a) at rest, highlight visible; (b) a pressed/darker variant with the highlight flattened.
>
> PRODUCTION REQUIREMENTS — Landscape canvas, 400 × 100 each. Transparent background outside the rounded-rect shape. No text.
>
> SAVE AS — `gacha-button-primary-default.png`, `gacha-button-primary-pressed.png`

### 12.27 — `gacha-parchment-texture.png`

> [COLLECTION STYLE block]
>
> TASK — A seamless, tileable paper-grain texture: warm cream parchment #F4E4C9 with subtle fiber texture and faint irregular mottling. No illustration, no objects.
>
> PRODUCTION REQUIREMENTS — Square canvas, 512 × 512, must tile edge-to-edge with no visible seam. No transparency. No text.
>
> SAVE AS — `gacha-parchment-texture.png`

### 12.28 — `gacha-panel-corner.png`

> [COLLECTION STYLE block]
>
> TASK — A single gold filigree corner ornament with one faceted purple gem accent, positioned in the upper-left of the canvas only, rest of canvas empty — rotated in code to decorate all four corners of a panel.
>
> PRODUCTION REQUIREMENTS — Square canvas, 128 × 128. Transparent background. No text.
>
> SAVE AS — `gacha-panel-corner.png`

### 12.29 — `gacha-divider.png`

> [COLLECTION STYLE block]
>
> TASK — Horizontal ornamental divider: thin gold line, central diamond-shaped purple gem, small curling gold flourishes on each side, symmetrical.
>
> PRODUCTION REQUIREMENTS — Landscape canvas, 512 × 48. Transparent background. No text.
>
> SAVE AS — `gacha-divider.png`

---

# 13. App icons and splash screens (2 masters → 10 files)

Same MASTER STYLE BLOCK as everything else — the app icon represents the whole app now.

### 13.1 — Icon master

> [MASTER STYLE BLOCK]
>
> TASK — A mobile app icon: a single stylised four-petalled violet flower-star mark, centred, in pale violet #F4E4C9 and cream, on a rich deep violet #7B4FBF background with a very subtle radial glow behind the mark. Simple enough to read clearly at 40 pixels. Two tiny gold sparkles at the upper right.
>
> PRODUCTION REQUIREMENTS — Square canvas, 1024 × 1024. Full-bleed, no transparency, no rounded corners (iOS applies its own mask). Mark sits entirely within the centre 66% of the canvas. No text, no letters.
>
> SAVE AS — `icon-master.png`

### 13.2 — Splash master

> [MASTER STYLE BLOCK]
>
> TASK — A portrait launch screen: deep violet #7B4FBF fading to warm blush and cream at the bottom, the same four-petalled flower-star mark from the icon centred at 40% of the height, softly glowing, a scatter of small stars in the upper third. Nothing else.
>
> PRODUCTION REQUIREMENTS — Portrait canvas, 1290 × 2796. No text, no character. Centre stays simple — this gets cropped differently per device size.
>
> SAVE AS — `splash-master.png`

Then run the resize script in `ART_ASSET_PROMPTS.md` section 12 to turn these two masters into the 10 actual icon/splash files iOS needs (`icon-32/192/512`, `icon-maskable-512`, `apple-touch-icon-180`, and 5 splash sizes) — no need to generate those individually.

---


---

# Checklist

- [ ] Section 1 — 30 guide poses (5 guides × 6)
- [ ] Section 2 — 1 guide selection background
- [ ] Section 3 — 6 intro storyboard pages
- [ ] Section 4 — 4 home world environments
- [ ] Section 5 — 5 weather icons
- [ ] Section 6 — 7 economy assets
- [ ] Section 7 — 18 world unlock items
- [ ] Section 8 — 3 story chapters
- [ ] Section 9 — 9 milestone badges
- [ ] Section 10 — 5 celebration scenes

**= 88 illustrations, all of them regenerating the currently-deployed set**

- [ ] Section 12A — 13 active Collection/Summon files (rendered by real screens today)
- [ ] Section 12B — 16 queued Collection/Summon files (planned, not yet wired to a screen)
- [ ] Section 13 — 2 masters → 10 icon/splash files

Section 11 is intentionally absent — it was the original icon section before this file
merged everything into Section 13.

**Grand total: 127 files, from 119 generations, all in one consistent style.**
