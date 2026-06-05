# Movie Room Poster Marquee

A static movie-room poster marquee for vertically mounted displays. It keeps the theater-style marquee, poster rotation, filters, favorites, custom poster library, TMDb modes, top-grossing year presets, fullscreen controls, ticker, debug panel, and trailer behavior.

## Local Run

This is a static site. You can run it with any simple local web server from the project folder:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

You can also use any static server you already like. Opening `index.html` directly may work for demo mode, but a local server is the more reliable way to test browser behavior.

## GitHub Pages Deployment

This repo includes `.github/workflows/pages.yml`. On every push to the `main` branch, GitHub Actions validates the static files and deploys the whole site to GitHub Pages.

Manual GitHub setup:

1. Create a new GitHub repository.
2. Add these files to it and push them to the `main` branch.
3. In GitHub, open the repository settings.
4. Go to **Pages**.
5. Under **Build and deployment**, set **Source** to **GitHub Actions**.
6. Go to the **Actions** tab.
7. Run or wait for **Deploy static site to GitHub Pages**.
8. After it finishes, return to **Settings > Pages** and use the published Pages URL.

## Settings Storage

User settings are stored in the browser with `localStorage`:

- `posterwall.settings`: marquee title, TMDb key, source mode, banner mode, filters, timer, top-grossing range, and sort mode
- `posterwall.library`: custom poster library
- `posterwall.favorites`: starred posters

These settings are per browser and per site URL. A different device, browser, or GitHub Pages URL starts with fresh settings.

## Browser-Side Config Pattern

`config.js` contains safe default settings and intentionally leaves `apiKey` empty. Do not commit real API keys or other secrets.

For TMDb, the recommended pattern is to paste your TMDb v3 API key into the app's Settings panel on each display. The app stores it in that browser's `localStorage`.

Because this is a pure static frontend, any API key used by the browser is visible to that browser. Static GitHub Pages cannot hide secrets. For private secret handling, this project would need a backend or serverless proxy, which is intentionally out of scope for this pass.

## TMDb Behavior

TMDb support uses the browser to call TMDb's public API directly. With a TMDb v3 API key, the app can load:

- now playing
- upcoming
- top rated
- popular
- top-grossing style ranges using TMDb discovery plus movie detail revenue enrichment
- embedded trailers when TMDb returns a YouTube trailer

If TMDb fails, is blocked, or no key is configured, the app falls back to demo posters or custom posters depending on the selected source mode.

## Current Limitations

- No backend is included.
- TMDb keys cannot be hidden in a static-only GitHub Pages app.
- Settings, uploaded custom posters, and favorites live only in the current browser storage.
- Uploaded custom poster images are stored as browser data URLs, so very large libraries can consume local browser storage.
- Top-grossing mode depends on TMDb data availability and revenue enrichment calls; missing revenue may show as `$0`.

## Validation

Run the lightweight static check with:

```bash
npm test
```

The check confirms that required files exist, `index.html` loads the app in the expected order, the old inline app bundle is gone, and no TMDb API key appears to be hardcoded in `config.js`.
