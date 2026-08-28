# public/art

This folder is where the 88 illustration WebP files go: guide poses, environments,
weather icons, economy assets, world items, story pages, milestone badges, and
celebration scenes.

It's empty right now. The app runs fine without any of these — missing art renders
as a soft violet placeholder showing the asset id it's waiting for (e.g.
`guide-maple-idle-front`), so nothing breaks while you fill this in.

To generate the files: see `/ART_ASSET_PROMPTS.md` at the repo root for the
copy-paste ChatGPT prompts, and section 12 of that file for the conversion script
that produces the `.webp` files that belong here.

Filenames must match exactly (case-sensitive, no extension needed when referenced
in code — e.g. a file here named `weather-bright.webp` is referenced in code as
`weather-bright`).
