# /welldone.cafe
## Publish
1. In `_config.yml`, set `contact_email` to your email address (or FormSubmit alias token after activation).
2. Create a GitHub repo and upload everything in this folder (not the folder itself).
3. Settings > Pages > Deploy from a branch > `main`, `/ (root)`.
4. Custom domain: enter `welldone.cafe`. At your DNS provider add A records for `@`:
   185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   and a CNAME `www` -> `YOURNAME.github.io`. Then enable Enforce HTTPS.
5. Submit the contact form once on the live site and click the FormSubmit activation link sent to your inbox.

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

## Publishing a post
1. `bash new.sh "Post title" Faith`
2. Edit the new file in `_posts/`
3. `bash push.sh "New post: Post title"`

## Contact form
The footer mail dropdown and `/contact/` page both use `_includes/contact-form.html` and submit in the background via FormSubmit AJAX to `contact_email` in `_config.yml`, showing an inline confirmation message below the button without leaving the page.
