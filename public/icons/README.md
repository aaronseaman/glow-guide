# public/icons

This folder is where the 10 app-icon and splash-screen PNG files go:

- icon-32.png
- icon-192.png
- icon-512.png
- icon-maskable-512.png
- apple-touch-icon-180.png
- splash-1290x2796.png
- splash-1179x2556.png
- splash-1170x2532.png
- splash-1125x2436.png
- splash-828x1792.png

It's empty right now. `index.html` and `manifest.webmanifest` already reference all
ten filenames, so the app will show broken-icon placeholders in the browser tab and
on the iOS home screen until these are added — everything else in the app works
regardless.

To generate them: see section 11 (masters) and section 12 (resize script) of
`/ART_ASSET_PROMPTS.md` at the repo root.
