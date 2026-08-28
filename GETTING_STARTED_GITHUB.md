# Getting started: push this to GitHub and deploy for testing

This gets the app live on GitHub Pages in about five minutes, with no art required —
missing images show a labelled placeholder, so the whole app is testable today.

---

## 1. Create the repository

On GitHub: **New repository** → name it (e.g. `glow-guide`) → **Public** or **Private**
(either works with GitHub Pages, but Private Pages sites need a paid plan) → do **not**
initialise with a README, `.gitignore`, or licence, since this zip already has them.

## 2. Unzip and push

```bash
unzip glow-guide.zip
cd glow-guide

git init
git add .
git commit -m "Initial commit: Glow Guide"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

## 3. Turn on GitHub Pages

In the repository on GitHub: **Settings → Pages → Build and deployment → Source** →
select **GitHub Actions**.

That's the only manual setting. The workflow already included at
`.github/workflows/deploy.yml` does everything else automatically:

- Installs dependencies
- Runs the test suite (74 tests) and typechecks — a broken build won't deploy
- Builds with the correct base path, read automatically from your repository name
- Publishes to Pages

## 4. Watch it deploy

Go to the **Actions** tab in your repository. You should see a workflow run start
within a few seconds of the push. It takes about a minute. When it finishes with a
green check, your app is live at:

```
https://<your-username>.github.io/<your-repo-name>/
```

Every future push to `main` redeploys automatically.

## 5. Open it

**On the phone (recommended for real testing):** open that URL **in Safari**
specifically — Chrome on iOS can't install home-screen apps. Tap **Share**, then
**Add to Home Screen**. It launches full-screen with no browser bar, and works
offline after the first load.

**On a computer:** just open the URL in any browser. The app works the same way,
just without the "installed app" feel.

---

## Testing before the art is finished

Nothing above depends on `public/art/` or `public/icons/` having any files in them.
Right now those folders are empty (see the `README.md` inside each one). Every
missing image renders as a small violet tile with the asset's id written on it — so
you can test the full onboarding flow, the daily loop, the shop, the safety
screening, crisis mode, and settings today, and drop in real art incrementally
without redeploying anything structural.

As you generate art with the prompts in `ART_ASSET_PROMPTS.md`, drop the resulting
`.webp` files into `public/art/` and the icon/splash `.png` files into
`public/icons/`, then:

```bash
git add public/art public/icons
git commit -m "Add guide artwork"
git push
```

That push triggers the same automatic deploy — no other step needed.

## If something doesn't deploy

Check the **Actions** tab for the failed run and open it — the most common causes:

- **Tests failing.** Run `npm test` locally first; the workflow won't deploy on a
  red test run by design.
- **Wrong base path / blank page with 404s in the console.** This means Pages isn't
  set to "GitHub Actions" as the source (step 3), or the repository was renamed
  after first deploying — push again to pick up the new name.
- **Pages never enabled.** If the Actions tab shows the build succeeding but there's
  no live site, double check Settings → Pages → Source is "GitHub Actions", not
  "Deploy from a branch".

## Manual deploy (fallback)

If you'd rather not use GitHub Actions:

```bash
REPO_NAME=<your-repo-name> ./deploy.sh
```

Then set **Settings → Pages → Source** to **Deploy from a branch**, branch
`gh-pages`. See `README.md` for more on this path.
