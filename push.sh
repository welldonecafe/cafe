#!/usr/bin/env bash
# Usage: bash push.sh "commit message"
set -e
cd "$(git rev-parse --show-toplevel)"
if [ -f site-update.zip ]; then
  unzip -o site-update.zip
  rm site-update.zip
fi
git add -A
git status --short
git diff --cached --quiet || git commit -m "${1:-Update site}"
git pull --rebase
git push
