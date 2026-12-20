# Lendue website

The public website for Lendue: a small static site with the landing page, the support page, the privacy policy and the terms. There is no build step.

The app is not in this repository. It lives in [SaadOpencode1/lendue-app](https://github.com/SaadOpencode1/lendue-app) and runs at <https://app.lendue.com/>.

## Branches

- `master` is the production branch. It publishes to <https://lendue.pages.dev/>.
- `develop` is the working branch for day-to-day edits. Send changes there and merge them into `master` when they are ready to publish.
- After cloning, switch to the working branch: `git checkout develop`.

## Files

- `index.html` — the landing page
- `support.html`, `privacy-policy.html`, `terms.html` — the pages linked from the footer
- `site.css` — all styles, light and dark themes
- `theme.js` — light/dark switch
- `zoom.js` — screenshot lightbox
- `fonts/` — Bricolage Grotesque
- `img/` — icon, social image and screenshots (dark in `img/`, light in `img/light/`)
- `_redirects` — keeps this README off the public site

## Preview locally

```sh
npx --yes serve . -l 8080
```

Open <http://127.0.0.1:8080/>. Clean links such as `/support` work, as they do on Cloudflare Pages.

## Deploy

The site is plain static files and deploys to the Cloudflare Pages project `lendue`.

- **On push, once connected:** connect this repository to the `lendue` project in the Cloudflare dashboard (production branch `master`, no build command, output directory `/`). After that, every push to `master` publishes <https://lendue.pages.dev/> and other branches such as `develop` get preview links.
- **Manual:** from a checkout of `master`, with a Cloudflare login that can deploy the `lendue` project:

```sh
npx wrangler pages deploy . --project-name lendue
```

A manual deploy from `develop` creates a preview deployment instead of publishing live.

## Where the screenshots come from

The screenshots in `img/` are made from the app by the screenshot scripts in the app repository (`scripts/capture-store-shots.mjs` and `scripts/make-store-graphics.py`), then copied here. This repository is the only home of the site; the app repository no longer keeps a copy.
