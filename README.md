# Lendue landing page

The public landing page for Lendue — one static page with its stylesheet, fonts and screenshots. There is no build step.

The app is not in this repository. It lives in [SaadOpencode1/lendue-app](https://github.com/SaadOpencode1/lendue-app) and runs at <https://app.lendue.com/>.

## Files

- `index.html` — the landing page
- `site.css` — all styles, light and dark themes
- `theme.js` — light/dark switch
- `zoom.js` — screenshot lightbox
- `support.html`, `privacy-policy.html`, `terms.html` — pages linked from the footer
- `fonts/` — Bricolage Grotesque
- `img/` — icon, social image and screenshots (dark in `img/`, light in `img/light/`)

## Preview locally

```sh
python3 -m http.server 8080
```

Open <http://127.0.0.1:8080/>. Clean links such as `/support` need a host that maps them to `support.html`.

## Deploy

The site is plain static files. Connect this repository to Cloudflare Pages with no build command and the output directory set to `/`, or deploy from a checkout with:

```sh
npx wrangler pages deploy . --project-name lendue
```
