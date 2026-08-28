#!/usr/bin/env bash
# Manual deploy to the gh-pages branch. The GitHub Actions workflow does this
# automatically on every push to main; this script is the fallback.
set -euo pipefail

REPO_NAME="${REPO_NAME:-$(basename "$(git rev-parse --show-toplevel)")}"
export VITE_BASE="/${REPO_NAME}/"

echo "Building with base ${VITE_BASE}"
npm ci
npm run build

# GitHub Pages serves Jekyll by default, which hides files starting with _.
touch dist/.nojekyll

# Single-page fallback so a hard refresh on any path still loads the app.
cp dist/index.html dist/404.html

npx gh-pages --dist dist --dotfiles --branch gh-pages --message "Deploy $(git rev-parse --short HEAD)"

echo
echo "Deployed. In the repository settings, set Pages to serve from the gh-pages branch."
echo "Then open https://<your-username>.github.io/${REPO_NAME}/ in Safari on the iPhone,"
echo "tap Share, then Add to Home Screen."
