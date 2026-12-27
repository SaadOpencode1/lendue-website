# Lendue website

The public website for Lendue: a small static site with the landing page, the support page, the privacy policy and the terms. There is no build step.

The site is published with GitHub Pages at <https://saadopencode1.github.io/lendue-website/>. The final landing address will be <https://lendue.com/>.

The app is not in this repository. The web app runs at <https://lendue-app.pages.dev/>, and the buttons and links on every page point there. The planned address is <https://app.lendue.com/>; see the `app.lendue.com` note under Custom domain for the current state.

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
- `_redirects` — Cloudflare Pages only; it sends `/README.md` to `/` on `lendue.pages.dev`. On GitHub Pages, `README.md` and `_redirects` are served as plain files.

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

`lendue.com` already resolves on Cloudflare nameservers, but it currently serves an old copy of this site, not the files in this repository. Its DNS zone is not in the Cloudflare account used for the Pages projects, so the records must be changed in the account that holds `lendue.com`. To point it at this site:

1. At the DNS provider, replace the proxied apex A/AAAA records for `lendue.com` with GitHub Pages A records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`. In Cloudflare, keep them **DNS only** (grey cloud), not proxied: GitHub Pages cannot verify the domain or issue its HTTPS certificate behind Cloudflare's proxy.
2. Add a CNAME for `www` to `saadopencode1.github.io` (DNS only) if you want `www.lendue.com`.
3. Add a file named `CNAME` at the repository root with one line: `lendue.com`.
4. In the repository settings under Pages, set the custom domain to `lendue.com` and turn on "Enforce HTTPS".
5. Change `og:image` in `index.html` to `https://lendue.com/img/feature-1024x500.png`.

Do not add `CNAME` before the DNS points at GitHub Pages: GitHub then redirects the github.io address to `lendue.com`, and the site cannot be reached.

`app.lendue.com` is separate: it belongs to a Cloudflare Pages project in another Cloudflare account, not to this repository. That project still serves an old build of the web app (its `/login` and `/signup` pages return 404), and pushes to the `lendue-app` repository do not update it. The current web app is at <https://lendue-app.pages.dev/>, served from the `SaadOpencode1/lendue-app` repository, and the buttons and links on this site point there. When `app.lendue.com` is attached to the Cloudflare Pages project `lendue-app`, change the `https://lendue-app.pages.dev` links in the four HTML files back to `https://app.lendue.com`.

### Cloudflare Pages mirror

The older Cloudflare Pages project `lendue` still serves <https://lendue.pages.dev/>, so old links keep working. To update that copy from a checkout of `master`:

```sh
npx wrangler pages deploy . --project-name lendue
```

## Where the screenshots come from

The screenshots in `img/` are made from the app by the screenshot scripts in the app repository (`scripts/capture-store-shots.mjs` and `scripts/make-store-graphics.py`), then copied here. This repository is the only home of the site; the app repository no longer keeps a copy.
