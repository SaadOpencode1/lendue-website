# Lendue website

The public website for Lendue: a small static site with the landing page, the support page, the privacy policy and the terms. There is no build step.

The site is published with GitHub Pages at <https://saadopencode1.github.io/lendue-website/>. The final landing address will be <https://lendue.com/>.

The app is not in this repository. The web app address is <https://app.lendue.com/>, and the buttons and links on every page point there. See the `app.lendue.com` note under Custom domain for the DNS record it needs before it serves the new build.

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
- `fonts/` — Lexend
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

### Custom domain `app.lendue.com`

`app.lendue.com` is a custom domain of the Cloudflare Pages project `lendue-app` (the same Cloudflare account as the `lendue` project). The zone for `lendue.com` is in another Cloudflare account, so the DNS record must be made there. In that account, open the DNS records for `lendue.com`:

1. Delete the old A, AAAA or CNAME record for `app`.
2. Add a record: type `CNAME`, name `app`, target `lendue-app.pages.dev`, proxy off (DNS only, grey cloud). A CNAME cannot share its name with other records. Keep the proxy off: Cloudflare blocks a proxied CNAME between two accounts (error 1014).
3. Wait a minute or two. Cloudflare Pages checks the record, issues the HTTPS certificate and serves the new web app at <https://app.lendue.com/>.

If `app.lendue.com` still shows the old build after the record is live, remove `app.lendue.com` from the old Cloudflare Pages project in that account. Until the record is set, `app.lendue.com` answers from an old build, and the new build is at <https://lendue-app.pages.dev/>. The old copy of this site at <https://lendue.com/> also still links to <https://lendue-app.pages.dev/>.

### Cloudflare Pages mirror

The older Cloudflare Pages project `lendue` still serves <https://lendue.pages.dev/>, so old links keep working. To update that copy from a checkout of `master`:

```sh
npx wrangler pages deploy . --project-name lendue
```

## Where the screenshots come from

The screenshots in `img/` and `img/light/` show the current Graphite UI of the web app. They are raw 1080×2340 captures (540×1170 at 2x) from the local web build, taken with a headless Edge script that loads fixture data, in dark mode for `img/` and light mode for `img/light/`. The hero image and the eight screens are copied here with their names changed (for example `hero-screen.png`, `items.png`, `money.png`, `analytics.png`, `reminders.png`, `qr-handoff.png`, `add-entry.png`, `themes.png`, `settings.png`). `img/feature-1024x500.png` is the social image in the Graphite style. This repository is the only home of the site; the app repository no longer keeps a copy.
