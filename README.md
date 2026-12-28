# welldone.cafe

A minimal Jekyll site hosted on GitHub Pages, featuring articles, curated media feeds, and bilingual Gospel resources.

## Site Structure

```text
.
├── _config.yml                 # Jekyll configuration
├── _data/
│   └── feeds.yml               # Curated media/RSS feeds
├── _includes/
│   ├── contact-form.html       # Footer contact form
│   └── feed-list.html          # Main feed/filter navigation
├── _layouts/
│   ├── default.html            # Base page template
│   └── post.html               # Blog post template
├── _posts/                     # Blog articles (Markdown)
├── assets/
│   ├── app.js                  # Filtering & automatic YouTube embeds
│   ├── style.css               # Site styles
│   ├── media/                  # Downloadable media (e.g., Gospel_Tract_JP_EN.pdf)
│   └── posts/<slug>/           # Images organized by post slug
├── about.html                  # /about/
├── gospel.html                 # /ゴスペル/ (What is the Gospel? ゴスペル)
├── gospel-redirect.html        # /gospel/ -> /ゴスペル/ redirect
├── index.html                  # Home feed
├── apply.sh                    # One-command zip extract & push to main
└── CNAME                       # Custom domain configuration
```

## Quick Update via `apply.sh`

Use `apply.sh` to extract a `site-update.zip` package, stage all changes, rebase on `origin main`, and push to GitHub Pages.

**From the repo root (with `site-update.zip` in the root folder):**
```bash
bash apply.sh "Your commit message"
```

**Passing a zip file from another folder (e.g., Downloads):**
```bash
bash apply.sh ~/Downloads/site-update.zip "Your commit message"
```

> **Note:** `apply.sh` is excluded from the built GitHub Pages site in `_config.yml`. If `site-update.zip` is placed in the repo root, the script automatically removes it after extraction.

## Adding Content Manually

### New Blog Post
Create a Markdown file in `_posts/` using the format `YYYY-MM-DD-your-slug.md`:

```markdown
---
layout: post
date: 2026-06-01
title: "Your Post Title"
category: Missions
---

Your content here...
```

- **Categories:** `Missions`, `Faith`, `Life helps`, `Technology`
- **Images:** Place post images in `assets/posts/<your-slug>/` and reference them with:
  ```markdown
  ![]({{ '/assets/posts/<your-slug>/image.png' | relative_url }})
  ```
- **YouTube Videos:** Place a standalone YouTube link on its own line; `assets/app.js` automatically converts it into a responsive embed.

### Updating `/ゴスペル/`
- Page content: `gospel.html` (served at `/ゴスペル/`, with `/gospel/` redirecting automatically via `gospel-redirect.html`)
- Bilingual tract PDF: `assets/media/Gospel_Tract_JP_EN.pdf`

## Manual Git Push

If you edit files directly without a zip archive:

```bash
git add -A && git commit -m "Update site" && git pull --rebase origin main && git push origin main
```

GitHub Pages will rebuild automatically within a few minutes of pushing to `main`.