# Glow Guide

A gentle daily companion for the first years of motherhood. It runs entirely on the phone, works offline, and stores everything locally.

> The baby grows automatically. Glow Guide makes sure someone is still tending to the mother.

## What it is

A reverse Tamagotchi. The app never asks to be cared for; it cares for the user. There are no streaks, no punishment for absence, and no reward for being in a good mood. It rewards showing up, honesty, learning, asking for help, and real-world self-care — and nothing else.

## Quick start

```bash
git clone https://github.com/<you>/glow-guide.git
cd glow-guide
npm install
npm run dev        # http://localhost:5173
```

```bash
npm test           # 72 tests
npm run build      # typecheck + production build into dist/
npm run preview    # serve the built output
```

The app is fully usable before any art exists. Missing images render as a soft violet placeholder showing the asset id.

## Deploying to GitHub Pages

**Automatic (recommended).** Push to `main`. `.github/workflows/deploy.yml` typechecks, tests, builds with the correct base path, and publishes. In the repository settings, under **Pages**, set the source to **GitHub Actions**. That is the only manual step.

**Manual.**

```bash
REPO_NAME=glow-guide ./deploy.sh
```

Then set **Pages** to serve from the `gh-pages` branch.

### The base path

Vite must build with a base matching the repository name or every asset 404s. The workflow sets this automatically from `github.event.repository.name`. Building by hand:

```bash
VITE_BASE=/glow-guide/ npm run build
```

If the site is on a custom domain at the root, use `VITE_BASE=/`.

## Installing on an iPhone

1. Open the deployed URL **in Safari** (not Chrome — only Safari can install a home-screen app on iOS).
2. Tap **Share**, then **Add to Home Screen**.
3. Open it from the home screen. It launches full-screen, portrait, with no browser chrome, and works with no signal.

The first launch needs a connection to cache the app. After that it is fully offline.

### What iOS cannot do

Background push needs a server, and Glow Guide has none. Reminders therefore show while the app is open, and anything missed is shown once on next launch. Nothing in the app depends on notifications — they are purely additive. `src/notifications/provider.ts` is written as a swappable interface so a web-push backend can be added later without touching a single screen.

## Adding the art

Everything is in [`ART_ASSET_PROMPTS.md`](./ART_ASSET_PROMPTS.md): copy-paste prompts for ChatGPT, exact filenames, and a conversion script that produces the WebP files and iOS icons. Drop the results into `public/art/` and `public/icons/`.

## Documentation

| File | What's in it |
|---|---|
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Structure, data flow, state |
| [CLINICAL_SAFETY.md](./CLINICAL_SAFETY.md) | Safety state machine, screening, crisis mode |
| [GAME_SYSTEM.md](./GAME_SYSTEM.md) | Economy, progression, the anti-engagement taper |
| [CONTENT_MODEL.md](./CONTENT_MODEL.md) | Datasets and schemas |
| [PRIVACY_MODEL.md](./PRIVACY_MODEL.md) | Storage, export, deletion |
| [ART_BIBLE.md](./ART_BIBLE.md) | Colour, type, style rules |
| [ART_ASSET_MANIFEST.md](./ART_ASSET_MANIFEST.md) | Every asset id, size and status |
| [ART_ASSET_PROMPTS.md](./ART_ASSET_PROMPTS.md) | The ChatGPT prompts |

## Stack

Vite · TypeScript (strict) · Preact · Dexie/IndexedDB · Vitest. No runtime dependencies beyond Preact and Dexie. No CDN, no analytics, no network calls after install.

## A boundary worth stating

Glow Guide is not a medical device and not a therapist. It uses PHQ-2 and PHQ-9 as screening instruments only, and it routes to real humans whenever anything suggests that is needed. Safety and agency outrank gamification everywhere in this codebase, and there are tests that fail if that stops being true.
