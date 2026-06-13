# Sachin Janwalkar — Portfolio (GitHub Pages)

Static personal portfolio site. Plain HTML/CSS/JS — no build step required.

## Files in this repo

| File | Purpose |
|------|---------|
| `index.html` | Main page markup |
| `style.css`  | Styling (theme, layout, responsiveness) |
| `script.js`  | Renders Experience / Skills / Projects + filters |
| `profile.jpg` | Hero profile photo |
| `cv.pdf`     | Downloadable resume (linked from About → Download Resume) |
| `README.md`  | This file |

## Deploy on GitHub Pages

1. Create a new repo (e.g. `sjanwalkar.github.io` for a user site, or any name for a project site).
2. Add all the files above to the repo root.
3. Push to `main`.
4. Repo → **Settings → Pages** → Source: `Deploy from a branch` → Branch: `main` / `/ (root)` → Save.
5. Your site will be live at:
   - User site:    `https://sjanwalkar.github.io/`
   - Project site: `https://sjanwalkar.github.io/<repo-name>/`

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/sjanwalkar/<repo-name>.git
git push -u origin main
```

## Recommended extra files (optional but nice-to-have)

These aren't required for the site to work, but they make the repo more polished and SEO-/sharing-friendly:

- **`.gitignore`** — keep editor/OS junk out (`.DS_Store`, `node_modules/`, `.vscode/`, etc.).
- **`LICENSE`** — usually MIT for personal portfolios.
- **`favicon.ico`** (or `favicon.svg`) — shows in the browser tab. Add `<link rel="icon" href="favicon.ico">` in `<head>`.
- **`og-image.png`** (1200×630) — preview image when the site is shared on LinkedIn/Twitter. Add OpenGraph meta tags in `<head>`.
- **`robots.txt`** — `User-agent: *` + `Allow: /` so search engines crawl freely.
- **`sitemap.xml`** — helps SEO.
- **`CNAME`** — only if you connect a custom domain (file contains just the domain name, e.g. `sachinj.dev`).
- **`.nojekyll`** — empty file that disables Jekyll processing on GitHub Pages. Safe to include for plain static sites.
- **`404.html`** — custom not-found page.

## Local preview

Open `index.html` directly in a browser, or run a tiny server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Updating content

- **Experience / Skills / Projects** → edit the data arrays at the top of `script.js`.
- **About text, hero copy, contact info** → edit `index.html`.
- **Colors / fonts / spacing** → edit CSS variables in `:root` at the top of `style.css`.
- **Resume** → replace `cv.pdf` with your latest version (keep the filename).
- **Photo** → replace `profile.jpg`.
