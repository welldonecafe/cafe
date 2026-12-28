#!/usr/bin/env bash
# Usage:
#   bash apply.sh ["Commit message"]
#   bash apply.sh /path/to/site-update.zip ["Commit message"]
set -e
cd "$(git rev-parse --show-toplevel)"

ZIP="site-update.zip"
MSG="${1:-Update site}"
if [ -n "${1:-}" ] && [[ "$1" == *.zip ]]; then
  ZIP="$1"
  MSG="${2:-Update site}"
fi

[ -f "$ZIP" ] || { echo "$ZIP not found. Place site-update.zip in $(pwd) or pass its path."; exit 1; }

unzip -o "$ZIP"
[ "$ZIP" = "site-update.zip" ] && rm -f site-update.zip

# Retired posts (unzipping never deletes old files)
rm -f _posts/*-welcome.md _posts/*-gathering.md _posts/*-good-relationships.md \
      _posts/*-less-scrolling.md _posts/*-missionary-roots.md \
      _posts/*-learn-linux.md _posts/*-sample-post.md

git add -A
git status --short
git diff --cached --quiet || git commit -m "$MSG"
git pull --rebase origin main
git push origin main
echo "Done. GitHub Pages rebuilds in a few minutes."
