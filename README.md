# Portfolio — Muhammad Zaky Mubarok

Static site. No build step, no dependencies. Plain HTML + CSS + vanilla JS.

```
site/
  index.html     markup + content
  styles.css     Modernist tokens and layout
  app.js         EN / RU / ID language switcher
  favicon.svg
  _headers       Cloudflare Pages security + cache headers
  robots.txt
  assets/
    portrait.jpg  (optional — see below)
```

## Deploy to Cloudflare Pages

**Option A — drag & drop**
1. Cloudflare dashboard → Workers & Pages → Create → Pages → Upload assets.
2. Drop the contents of `site/` (the files, not the folder itself).
3. Deploy. Add your custom domain under the project's Custom domains tab.

**Option B — Git**
1. Push this folder to GitHub/GitLab.
2. Pages → Connect to Git → pick the repo.
3. Build command: *(leave empty)*. Build output directory: `site` (or `/` if the files are at the repo root). Framework preset: None.

**Option C — Wrangler CLI**
```bash
npx wrangler pages deploy site --project-name=zaky-portfolio
```

## Content edits

- All copy lives twice: the English default in `index.html`, and every language in the `DICT` object in `app.js` keyed by `data-i18n`. Change both when editing English text.
- Language order of preference: saved choice → `?lang=ru` query param → browser language → English.
- Portrait: drop a photo at `site/assets/portrait.jpg` (portrait crop, ~800×1000, under 300 KB). The figure stays hidden if the file is absent, so the page never shows a broken image.
- CV button points at the Google Drive direct-download URL. The file's sharing must be "Anyone with the link".

## Notes

- Fonts load from Google Fonts. To go fully self-hosted, download Plus Jakarta Sans and IBM Plex Mono into `assets/fonts/`, add `@font-face` rules at the top of `styles.css`, and remove the two `fonts.googleapis.com` links from `index.html`.
- `_headers` sets `X-Frame-Options: SAMEORIGIN`; remove that line if you ever want to embed the page in another site.
