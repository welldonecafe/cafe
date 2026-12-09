# /welldone.cafe
## Publish
1. In `_config.yml`, set `form_key` to your Web3Forms access key.
2. Create a GitHub repo and upload everything in this folder (not the folder itself).
3. Settings > Pages > Deploy from a branch > `main`, `/ (root)`.
4. Custom domain: enter `welldone.cafe`. At your DNS provider add A records for `@`:
   185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   and a CNAME `www` -> `YOURNAME.github.io`. Then enable Enforce HTTPS.
5. Submit each form once and check that the email arrives.

## Write a post
Add `_posts/YYYY-MM-DD-title.md`:

    ---
    layout: post
    title: My title
    category: Missions   (or Technology, Faith, Life helps)
    ---
    Your words here.

Don't date posts in the future; they stay hidden.

## Feeds
Edit `_data/feeds.yml` (replace the sample). Your own RSS is at `/feed.xml`.
