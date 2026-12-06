# Assylzhan Kuntubay: Personal Trilingual Website

A static personal portfolio website in **Kazakh, Russian and English** for a KBTU Information Systems student. It presents education, subjects, projects, interests and plans, and lets visitors get in touch without publishing sensitive personal data.

Built for *Software Engineering, Teacher-Supervised Individual Study #01* (KBTU).

## Live links

| | URL |
|---|---|
| InfinityFree | https://assylzhan.freehosting.dev |
| Vercel | https://assylzhantsis.vercel.app |
| Repository | https://github.com/assylzhannn/personal-website |

## Features

- **Three languages (KK / RU / EN)** with a switcher in the header. Language is chosen from `?lang=`, then the saved choice, then the browser language, otherwise English.
- **Single page with anchored sections:** Home, Quick facts, Birthday countdown, Education, Portfolio, Interests, Plans, Contact, Privacy.
- **Interests:** hobby gallery, favourite dramas and books, an interactive world map of places to visit (Leaflet), a chart of Kazakhstan peaks, and a music button (official YouTube player, starts only on click).
- **Birthday countdown** (day and month only, computed from the visitor's local time).
- **Contact form with validation in three languages.** It opens the visitor's mail app (`mailto:`); the site sends and stores nothing.
- **Light and dark colour schemes** (follows the device setting) with a burgundy / lavender / pink design.
- **Accessibility:** skip link, landmarks, one `h1`, visible focus, alt text, `aria-current`, `prefers-reduced-motion` support, target size of at least 24x24 px.
- **Graceful failure:** missing language file shows a visible error; missing photo shows a placeholder; failed map shows a message and a keyboard-usable list of places; no JavaScript shows a notice.

## Tech stack

Plain HTML, CSS and vanilla JavaScript. No build step, no backend, no frameworks, no cookies, no analytics.

Third-party items loaded at runtime: **Leaflet 1.9.4** (cdnjs), **OpenStreetMap tiles** (only when the map is shown) and the **YouTube no-cookie player** (only after the music button is pressed).

## Project structure

```
/
├── index.html          page markup (English default text)
├── style.css           design tokens, layout, light/dark scheme
├── app.js              i18n, map, peaks chart, countdown, form, music, scroll effects
├── 404.html            custom error page (kk/ru/en)
├── i18n/
│   ├── kk.json         Kazakh strings
│   ├── ru.json         Russian strings
│   └── en.json         English strings (also the fallback)
├── assets/img/         own photos, hobby images, cat sticker (WebP, EXIF removed)
│   └── places/         photos for the map popups
├── tests/
│   └── run_checks.py   25 automated checks (Playwright)
├── README.md
├── AGENTS.md           scope, conventions, content rules, acceptance criteria
└── CREDITS.md          licences and third-party material
```

## Run locally

The site loads its translations with `fetch`, so opening `index.html` by double-click does **not** work. Use a local server:

```bash
python -m http.server 8000
```

Then open **http://localhost:8000** in Chrome or Edge (not `http://[::]:8000`). Stop the server with `Ctrl+C`.

Check all three languages with `?lang=kk`, `?lang=ru` and `?lang=en`.

## Configuration

Two values at the top of `app.js` must be filled in:

| Constant | Purpose |
|---|---|
| `MAIL` | Public contact address used by the contact form |
| `VIDEO_ID` | YouTube ID of the official video for the music button (if empty, the button opens a YouTube search) |

## Editing content

- All visible text lives in `i18n/kk.json`, `ru.json` and `en.json`. **The three files must have identical keys** (currently 87). When you add a key, add it to all three.
- A small extra dictionary inside `app.js` holds strings that were added late.
- Book and drama comments are optional keys (for example `"c.kulpash"`). If a key is missing, nothing is shown on the card.
- Search for `[TODO]` in `i18n/*.json` to find fill-in slots (project role and link, comments, and so on). None should remain at release.

### Images

- Use `.webp` (`.jpg`, `.jpeg` and `.png` are also tried automatically).
- Map photos go in `assets/img/places/` with the names `lapland`, `seoul`, `cappadocia`, `niagara`, `positano`, `cinque` and `avatar` (Zhangjiajie).
- Remove EXIF/GPS metadata before adding any photo.
- Publish only your own photos or material you have permission to use, and record third-party items in `CREDITS.md`.

## Testing

```bash
pip install playwright
playwright install chromium
python tests/run_checks.py
```

The script serves the site locally in headless Chromium and runs 25 checks: key parity across languages, Kazakh letters and UTF-8, language switching and persistence, navigation and `aria-current`, responsive layout at 360 / 768 / 1280 px, form validation and `mailto` draft, countdown dates, no autoplay, graceful failures, accessibility basics, touch target size and privacy/404 pages. External CDN requests are blocked on purpose so the site's own fallback behaviour is tested. Last result: **25 of 25 passed**.
Still to be done manually: Lighthouse (mobile), axe or WAVE, a screen-reader pass, a second browser and a check on a real iPhone.

## Deployment

**Vercel (development preview / mirror):** import the GitHub repository, set Framework Preset to *Other*, leave Build and Install commands empty and set Output Directory to `.` (or the folder that contains `index.html`).

## Privacy

- **Published:** name, photo, KBTU and major, school name and years, subjects (no grades), certificate titles (text only), projects, interests, plans, GitHub and LinkedIn links, birthday (day and month only).
- **Never published:** phone number, home address, grades or GPA, documents, student ID, friends' names.
- **Storage:** only the chosen language is kept in `localStorage` under `portfolio.lang`. No cookies, no analytics, no tracking.
- **Contact form:** opens the visitor's own mail app. Nothing is sent to or stored on a server.

## Known limitations

- One URL for all languages, so search engines cannot index each language separately (no per-language `hreflang`).
- Leaflet is loaded from a CDN without Subresource Integrity (SRI). Fix: compute the hash from the exact file and add `integrity`.
- The contact address is visible in `app.js` and no email is shown on the page, so the "readable email without JavaScript" criterion (AC-11) is not met.
- Posters and covers of dramas and books belong to other people and are used small, with credit.
- The cat sticker position is not verified on iOS.

## Credits and licence

Third-party material, fonts and libraries are listed in `CREDITS.md`. Leaflet is under the BSD-2-Clause licence; map data is © OpenStreetMap contributors.

Site content and photos © Assylzhan Kuntubay.

## AI use

The first prototype was made with Bolt.new, and the static package, debugging, tests and review were done with Claude. The owner supplied all facts and photos, reviewed every text and is responsible for the submitted code. Exact prompts and responses are in the AI evidence document (`03_AI_Evidence`).
