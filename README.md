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

## Newsletter (follow.it)
Signup form posts to `newsletter_action` in `_config.yml` (default `https://api.follow.it/subscribe`).
First time: open https://follow.it/now from the live site (or add https://welldone.cafe/feed.xml at follow.it), then claim the feed.

## Publishing a post
1. `bash new.sh "Post title" Faith`
2. Edit the new file in `_posts/`
3. `bash push.sh "New post: Post title"`
GitHub Pages rebuilds `feed.xml`; follow.it checks it and emails subscribers.

## Signup copies (FormSubmit)
Set `signup_copy_to` in `_config.yml` to your email. Submit the form once on the live site, click the activation link FormSubmit emails you, then replace the address in the config with the random alias from that email.
