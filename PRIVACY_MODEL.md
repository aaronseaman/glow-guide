# Privacy model

## The short version

Everything stays on the phone. There is no account, no server, no analytics, and no network request after the app has been installed.

## What is stored, and where

All data lives in one IndexedDB database named `glow-guide`, in the browser's own storage on the device. Thirteen tables: profile, settings, wallet, safety state, mojo state, weather entries, screening results, quest attempts, reward events, unlocks, insights, memories, and day logs.

The most sensitive rows are the free-text notes on weather entries and the screening answers. Both are stored in plain form in local storage, because they are only ever read by the app that wrote them on the device that holds them.

`localStorage` is used for exactly one thing: the pending in-app reminder queue. It holds a title, a body and a timestamp, and nothing personal.

## What is not collected

- No name, email, phone number or account of any kind.
- No analytics, telemetry, crash reporting, session recording or attribution SDK.
- No advertising identifiers, no third-party scripts, no fonts or assets from a CDN.
- No cloud backup or sync.
- No location.

The app's own bundle is the entire dependency surface: Preact and Dexie, both bundled into the build.

## Network behaviour

On first load, the browser fetches the app shell and its assets from GitHub Pages. The service worker caches them. After that the app makes no requests at all — there is nowhere for it to send anything and no code that would.

This is verifiable: open the network tab, use the app, and watch nothing happen.

## The controls she has

All in **More → Privacy and data**.

| Control | Effect |
|---|---|
| **Export everything** | Downloads a JSON file containing every row. This is the only copy of the data that ever leaves the device, and only because she asked. |
| **Import a file** | Replaces the entire database with a previous export. Validated: refuses anything that is not a Glow Guide export, and refuses exports from a newer schema version. |
| **Delete activity history** | Clears check-ins, weather, reflections and day logs. Keeps the profile, the world, and the stars. |
| **Reset rewards** | Sets coins, gems and unlocked items to nothing. **Keeps the stars**, because they were earned. |
| **Delete everything** | Drops the database and reopens it seeded and empty. Not recoverable. |

Every destructive action requires a confirmation sheet that states plainly what will and will not be removed.

## Deletion outside the app

Removing the app from the home screen, or clearing website data for the site in Safari settings, deletes the database with it. There is no residue anywhere else, because there is nowhere else.

## Storage durability

Browser storage can be evicted by the operating system under storage pressure. On iOS, home-screen web apps hold their data more reliably than a browser tab, which is one reason the install flow matters. The export function exists partly for this reason, and it is worth telling users to take one occasionally.

## Schema versioning

`SCHEMA_VERSION` in `src/db/db.ts` is bumped whenever the shape changes, with a Dexie `.upgrade()` migration. Imports check the version and refuse anything newer than the running app understands, rather than silently discarding fields it does not recognise.

## What this costs

Local-first means no cross-device sync, no recovery if a phone is lost without an export, and no way to offer help based on aggregate patterns. Those are real losses. They are accepted deliberately: a woman writing down that she is frightened of her partner, or that she has thoughts of not being here, should not have to trust a server, a company, or a future change of ownership with that sentence.
