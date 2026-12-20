# راه‌نما | Iranian Web Directory

A lightweight, Persian-first (RTL) directory of useful Iranian websites, public services, education portals and online tools.

## Features
- Responsive four-column desktop directory, collapsing to two columns and then one on smaller screens.
- Instant search across service names and keywords.
- Favorites and light/dark theme stored locally in the browser.
- Editable directory data in `data/services.json`.
- Persian metadata, canonical URL, Open Graph, JSON-LD, sitemap and robots.txt.
- No backend, database, paid API, build step or runtime dependency.

## Run locally
Open `index.html` through any static HTTP server. For example:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Add or edit a service
Edit `data/services.json`. Each category has an id, title, icon, CSS gradient and services. A service is an array: `[display name, icon, search keywords]`. The current buttons use Google search for the supplied keywords rather than guessing an unverified official URL. Replace this behavior with verified official destinations as they are confirmed.

## Deploy on GitHub Pages
1. In repository Settings → Pages, set the build and deployment source to **GitHub Actions**.
2. Push to `main` or run the **Deploy static directory to GitHub Pages** workflow manually.
3. GitHub Pages publishes the site at https://imanbarati.github.io/iran-web-directory/.

The repository is public and the site uses GitHub Pages' free static hosting. A custom domain can be configured later.

## SEO maintenance
Keep the canonical URL, Open Graph URL, sitemap URL and JSON-LD URL aligned if the repository or custom domain changes. Add individual category landing pages with unique useful Persian descriptions if you want category-level search traffic; avoid generating thin pages solely for keywords.

## License
MIT
