# Lendue website

The public website for Lendue: a small static site with the landing page, the support page, the privacy policy and the terms. There is no build step.

The app is not in this repository. It lives in [SaadOpencode1/lendue-app](https://github.com/SaadOpencode1/lendue-app) and runs at <https://app.lendue.com/>.

## Branches

- `master` is the production branch. It publishes to <https://lendue.pages.dev/>.
- `develop` is the working branch for day-to-day edits. Send changes there and merge them into `master` to publish.

## Files

- `index.html` — the landing page
- `support.html`, `privacy-policy.html`, `terms.html` — the pages linked from the footer
- `site.css` — all styles, light and dark themes
- `theme.js` — light/dark switch
- `zoom.js` — screenshot lightbox
- `fonts/` — Bricolage Grotesque
- `img/` — icon, social image and screenshots (dark in `img/`, light in `img/light/`)

## Preview locally

```sh
npx --yes serve . -l 8080
```

Open <http://127.0.0.1:8080/>. Clean links such as `/support` work, as they do on Cloudflare Pages.

## Deploy

The site is plain static files and deploys to the Cloudflare Pages project `lendue`. A deploy from `master` goes live on <https://lendue.pages.dev/>; a deploy from `develop` gives a preview link. Either connect this repository to Cloudflare Pages with no build command, production branch `master` and output directory `/`, or deploy from a checkout of the branch with:

```sh
npx wrangler pages deploy . --project-name lendue
```

## Where the screenshots come from

The screenshots in `img/` are made from the app by the screenshot scripts in the app repository (`scripts/capture-store-shots.mjs` and `scripts/make-store-graphics.py`), then copied here. This repository is the only home of the site; the app repository no longer keeps a copy.
