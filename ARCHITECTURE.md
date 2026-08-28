# Architecture

## Shape

A single-page Preact app with no server, no router library, and no global framework state. Everything is local: the only network requests it ever makes are for its own shell and assets, and after installation it makes none.

```
index.html
└── src/main.tsx           entry, service worker registration, reminder wiring
    └── app.tsx            shell: boot, crisis interception, tab routing
        ├── screens/       one file per screen
        ├── components/    shared UI primitives
        ├── icons/         the SVG glyph set
        ├── state/store.ts the single store
        ├── game/          rewards, suggestions, progress, catalogue, weather
        ├── safety/        the safety state machine
        ├── content/       typed datasets — no logic
        ├── db/            Dexie schema, migrations, export/import
        └── util/          date maths
```

## Layering

Dependencies point one way only:

```
screens → state → game / safety → content → db/types
```

`content/` never imports from `game/`, `state/` or `screens/`. `game/` and `safety/` are pure: given inputs they return outputs, touch no database, and have no side effects. That is what makes them testable, and every rule that matters ethically lives in one of those two directories precisely so it can be tested.

## State

`src/state/store.ts` is a plain module-level object with a `Set` of listeners, exposed to components through `useSyncExternalStore`. There is no reducer, no context provider, no external state library.

The store is the only place that writes to the database. Screens call actions; actions write, then call `refresh()`, which re-reads and notifies. Reads are bounded (the last 400 attempts, 180 weather entries) so the store stays small however long the app is used; anything needing full history — milestone evaluation, insight rules — queries the database directly.

### Boot sequence

1. `ensureSeeded()` creates the five singleton rows if this is a fresh install.
2. `refresh()` loads everything into memory.
3. `openToday()` rolls the day over, creating today's `DayLog`, and queues any celebrations that came due while the app was closed.
4. `ready` flips true and the shell renders.

### Crisis interception

`app.tsx` checks the safety level before rendering anything else. At `human-support` or `urgent` it returns `<Crisis />` and nothing else in the app mounts. This is deliberately a hard branch at the top of the tree rather than a flag threaded through each screen, so no future screen can accidentally render game UI during a crisis.

## Persistence

Dexie over IndexedDB. Five singleton tables keyed by a fixed string (`profile`, `settings`, `wallet`, `safety`, `mojo`) and eight append-mostly tables. Schema versions are declared in `db.ts` with real `.upgrade()` migrations; v1 → v2 adds the region field and backfills star counts from reward history.

Export and import are symmetrical over the same table list, so adding a table means touching one place.

## Offline

`public/sw.js` uses network-first for navigations (so an update propagates on the next online launch) and cache-first for assets (safe, because Vite content-hashes every filename). The shell is precached on install. A failed service worker registration is silently ignored: the app still works, it simply is not offline.

## Rendering choices

- No routing library. Two pieces of state — `tab` and `route` — cover the whole app.
- No CSS framework. One token file, one stylesheet, plain class names.
- No icon library. `src/icons/Glyph.tsx` holds every UI mark as inline SVG. There is no emoji anywhere in the product.
- Art is loaded through `<Art>`, which falls back to a labelled placeholder on error, so the app is complete and usable before any image exists.

## Testing

Vitest with `fake-indexeddb` for database tests and jsdom for the rest. The suite covers date maths, the reward economy, the safety machine, the suggestion engine, dataset integrity, and the database lifecycle. Several tests exist specifically to fail if a product principle is quietly broken — that mood cannot affect a reward, that mojo content cannot appear without opt-in, that partner quests vanish when safety is flagged.
