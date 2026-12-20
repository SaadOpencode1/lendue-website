# Lendue website

The public website for Lendue: a small static site with the landing page, the support page, the privacy policy and the terms. There is no build step.

The site is published with GitHub Pages at <https://saadopencode1.github.io/lendue-website/>. The final landing address will be <https://lendue.com/>.

The app is not in this repository. It lives in [SaadOpencode1/lendue-app](https://github.com/SaadOpencode1/lendue-app), and the web app runs at <https://app.lendue.com/>. The buttons and links on every page point there.

## Branches

- `master` is the production branch. Every push to `master` publishes the site to GitHub Pages.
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
- `.nojekyll` — tells GitHub Pages to serve the files as they are, with no Jekyll build
- `_redirects` — Cloudflare Pages only; keeps this README off `lendue.pages.dev`

All links inside the site are relative, so the pages work at the GitHub Pages path (`/lendue-website/`) and at a domain root (`lendue.com`).

## Preview locally

```sh
npx --yes serve . -l 8080
```

Open <http://127.0.0.1:8080/>. Clean links such as `/support` work.

## Deploy

The site is plain static files. GitHub Pages publishes it from the repository root of `master`:

- <https://saadopencode1.github.io/lendue-website/>
- <https://saadopencode1.github.io/lendue-website/support>
- <https://saadopencode1.github.io/lendue-website/privacy-policy>
- <https://saadopencode1.github.io/lendue-website/terms>

The repository is public because GitHub Pages on the Free plan only works for public repositories. No workflow file is needed: GitHub's built-in Pages build runs on every push to `master`.

### Custom domain `lendue.com`

When DNS for `lendue.com` is ready to point at this site:

1. Add a file named `CNAME` at the repository root with one line: `lendue.com`.
2. At the DNS provider, point the apex `lendue.com` at GitHub Pages with A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, and add a CNAME for `www` to `saadopencode1.github.io`.
3. In the repository settings under Pages, set the custom domain to `lendue.com` and turn on "Enforce HTTPS".
4. Change `og:image` in `index.html` to `https://lendue.com/img/feature-1024x500.png`.

Do not add `CNAME` before the DNS points at GitHub Pages: GitHub then redirects the github.io address to `lendue.com`, and the site cannot be reached.

The web app is separate and stays at `app.lendue.com`; do not attach it to this repository.

### Cloudflare Pages mirror

The older Cloudflare Pages project `lendue` still serves <https://lendue.pages.dev/>, so old links keep working. To update that copy from a checkout of `master`:

```sh
npx wrangler pages deploy . --project-name lendue
```

## Where the screenshots come from

The screenshots in `img/` are made from the app by the screenshot scripts in the app repository (`scripts/capture-store-shots.mjs` and `scripts/make-store-graphics.py`), then copied here. This repository is the only home of the site; the app repository no longer keeps a copy.
