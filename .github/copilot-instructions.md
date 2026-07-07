# Guidance for AI coding agents — GLIDEPATH static site

This repository is a small, static 6-page marketing site (no build tools). The instructions below are focused, actionable and reference concrete files so an AI agent can be productive immediately.

1) Big picture
- Purpose: a static marketing site for a chauffeur/airport-transfer business. All pages are static HTML/CSS/JS and live in the repo root (`index.html`, `fleet.html`, `booking.html`, `pricing.html`, `faq.html`, `contact.html`).
- No backend, no bundler. To preview locally, open `index.html` in a browser or run: `python3 -m http.server 8000` from the repo root.

2) Major components & responsibilities
- `index.html`, `*.html` — page markup and per-page meta tags / SEO. Each page contains content and references the shared CSS/JS.
- `styles.css` — single stylesheet using CSS custom properties for theme tokens. The site relies heavily on variables (see `:root` + `[data-theme="light"]`). Use these tokens when changing colors, spacing or creating new components.
- `main.js` — shared behavioral scripts (theme toggle, mobile nav, loader, reveal animations, carousels, WhatsApp floating button, form handling). It uses `data-` attributes widely to target DOM elements (examples: `data-theme-toggle`, `data-nav-toggle`, `data-reveal`, `data-carousel`, `data-carousel-track`).

3) Project-specific conventions and patterns
- Theme: Theme is controlled by `document.documentElement` attribute `data-theme` (values: `dark` default | `light`). `main.js` persists the choice to `localStorage` key `glidepath-theme`.
  - Example: change token values in `styles.css` under `:root` (dark) and `[data-theme="light"]` (light).
- DOM targeting: prefer `data-*` attributes. When adding behavior, follow existing pattern: hook into `DOMContentLoaded` and query by `[data-...]` selectors.
- Carousels: horizontal scroll containers with controls (`[data-carousel]` wrapper and `[data-carousel-track]`). Use the existing `step()` logic in `main.js` if adding new carousel controls.
- Reveal animations: elements use `[data-reveal]` and an IntersectionObserver to add `is-visible` class.
- Accessibility: interactive elements have `aria-*` attributes (e.g., WhatsApp anchor uses `aria-label`). Keep `:focus-visible` styling in CSS when adding interactive controls.

4) Integration points & deploy / runtime notes
- WhatsApp: `main.js` contains a single `phone` variable near the WA injection block. Replace `var phone = "15551234567";` with your international number (no `+` or spaces).
- Forms: `handleGlidepathForm` in `main.js` prevents submission (`e.preventDefault()`) and shows a local success message. To attach a real endpoint:
  - Add `action="<FORM_ENDPOINT>" method="POST"` to the `<form>` in `booking.html` / `contact.html`.
  - Remove or modify the `preventDefault()` behavior in `handleGlidepathForm` and/or implement a `fetch()` POST to the endpoint.
  - The README suggests using Formspree/Basin/EmailJS.
- Google Maps: pages use an embed `google.com/maps?q=...&output=embed`. Replace the text query in `booking.html` and `contact.html` with the business address. For live autocomplete or advanced maps, a Google Maps API key & billing are required.

5) Testing / debugging workflows
- Local preview: open `index.html` directly or run `python3 -m http.server 8000` and navigate to `http://localhost:8000`.
- JS debugging: scripts are vanilla JS (no transpilation). Open DevTools, set breakpoints in `main.js` (loaded from the root) and watch `localStorage` key `glidepath-theme` and `document.documentElement.dataset.theme`.
- CSS debugging: theme tokens are in `styles.css`. Toggling `data-theme` in the inspector reproduces the light/dark appearance.

6) What not to change (unless instructed)
- Do not introduce a build tool or heavy dependency for simple tasks. This repo is intentionally zero-build — Cloudflare Pages deploys it as-is.
- Vehicle illustration placeholders: `.car-visual` blocks use placeholder SVGs. Replace them with licensed images only.

7) Examples (copyable snippets)
- Toggle theme (JS uses): `document.documentElement.setAttribute('data-theme', 'light')`
- WhatsApp injection (change phone): `var phone = "15551234567"; // replace with your number`
- Form handler stub to remove/replace: `form.addEventListener('submit', function(e) { e.preventDefault(); /* ... */ });`

8) Editing & PR guidance for AI agents
- Keep changes minimal, preserve markup semantics and accessibility attributes.
- When modifying `main.js`, preserve the IIFE wrapper and the `window.handleGlidepathForm` export so pages calling it continue to work.
- If adding new interactive features, prefer `data-` hooks and `is-visible` or `open` class toggles to match existing patterns.

If any of these items are unclear or you want me to expand examples (form POST, fetch example, or a small unit test harness), tell me which area to expand. I'll update this file accordingly.
