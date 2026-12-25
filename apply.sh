#!/usr/bin/env bash
# Usage: bash apply.sh   (upload this file and site-update.zip to the repo's main folder first)
set -e
cd "$(git rev-parse --show-toplevel)"

[ -f site-update.zip ] || { echo "site-update.zip not found in $(pwd). Upload it first."; exit 1; }

unzip -o site-update.zip
rm -f site-update.zip

# Retired posts (unzipping never deletes old files)
rm -f _posts/*-welcome.md _posts/*-gathering.md _posts/*-good-relationships.md \
      _posts/*-less-scrolling.md _posts/*-missionary-roots.md \
      _posts/*-learn-linux.md _posts/*-sample-post.md

git add -A
git status --short
git diff --cached --quiet || git commit -m "${1:-Update site}"
git pull --rebase origin main
git push origin main
echo "Done. GitHub Pages rebuilds in a few minutes."
