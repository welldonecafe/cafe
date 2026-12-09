#!/usr/bin/env bash
# Usage: bash new.sh "Post title" Category   (Category: Missions, Technology, Faith or Life)
set -e
cd "$(git rev-parse --show-toplevel)"
title="${1:?Give a title, e.g. bash new.sh \"My post\" Faith}"
cat="${2:-Life}"
slug=$(echo "$title" | tr '[:upper:]' '[:lower:]' | sed 's/[^a-z0-9]\+/-/g; s/^-\|-$//g')
day=$(date -u +%Y-%m-%d)   # UTC, so the post is never "in the future" for the build
file="_posts/$day-$slug.md"
[ -e "$file" ] && { echo "$file already exists"; exit 1; }
cat > "$file" <<POST
---
layout: post
title: "$title"
category: $cat
---
Write your post here.

## Sources

- Author. (Year). Title. [link](https://example.com)
POST
echo "Created $file. Edit it, then run: bash push.sh \"New post: $title\""
