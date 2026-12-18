#!/bin/sh
# Builds the site for GitHub Pages and uploads it to the gh-pages branch.
# Usage: npm run deploy:pages
set -e
REPO_URL=$(git remote get-url origin)
npm run build:pages
cd dist
rm -rf .git
git init -q -b gh-pages
git add -A
git -c user.name="$(git -C .. config user.name)" -c user.email="$(git -C .. config user.email)" commit -q -m "Publish site to GitHub Pages"
git push -q -f "$REPO_URL" gh-pages
rm -rf .git
echo "Uploaded to the gh-pages branch. GitHub usually publishes it within 1-2 minutes."
