# GLIDEPATH — Chauffeur & Airport Transfers Website

A 6-page static site: `index.html`, `fleet.html`, `booking.html`, `pricing.html`, `faq.html`, `contact.html`, plus shared `css/styles.css` and `js/main.js`. No build step, no framework, no server required — open `index.html` locally or deploy as-is.

## What's already working
- Full-screen animated hero, glassmorphism cards, dark/light mode (remembers choice), page loader, scroll-reveal animations, fleet carousel, testimonial carousel, pricing cards, FAQ accordion, floating WhatsApp button, responsive nav.
- SEO basics: unique titles/descriptions per page, Open Graph tags, canonical links, `robots.txt`, `sitemap.xml`, and JSON-LD structured data (LocalBusiness + FAQPage).
- Vehicle images are placeholder line-art (not real car photos), so there's nothing to swap out for copyright reasons — replace with your own fleet photography whenever you have it (see below).

## Three things you'll need to connect yourself
I can't create third-party accounts on your behalf, but everything is wired up and ready to go:

**1. WhatsApp button** — in `js/main.js`, find:
```js
var phone = "15551234567"; // TODO: replace with real WhatsApp Business number
```
Replace with your number in international format, no `+` or spaces (e.g. `919876543210`).

**2. Booking & contact forms → real email delivery** — the forms currently just show a success message locally; nothing is sent anywhere yet. Easiest free option:
1. Create a free account at [formspree.io](https://formspree.io) (or Basin, or EmailJS).
2. Create a form, copy the endpoint it gives you (e.g. `https://formspree.io/f/abc123`).
3. In `booking.html` and `contact.html`, add `action="YOUR_ENDPOINT"` and `method="POST"` to the `<form>` tag, and remove the `e.preventDefault()` stub in `main.js`'s `handleGlidepathForm` (or just let Formspree handle the redirect — it works even with the current setup if you set the form's `action`/`method` and drop the JS `preventDefault`).
4. Formspree's free tier covers 50 submissions/month, which is enough to start.

**3. Google Maps** — the embedded map on `booking.html` and `contact.html` uses the no-API-key embed (`google.com/maps?q=...&output=embed`), so it works immediately with just a text query. Replace `Kempegowda+International+Airport+Bengaluru` in both files with your real office address. If you later want live address autocomplete in the booking form, that requires a Google Cloud project and a Maps JavaScript API key (Google's free tier covers moderate traffic, but it does need a billing account on file).

## Real vehicle photos
Swap the placeholder SVG illustrations in `.car-visual` blocks with `<img>` tags pointing to your own photography once you have it — using real Mercedes/BMW/Range Rover marketing photos without a license isn't something I can generate or source for you.

## Deploying for free on Cloudflare Pages
1. Push this folder to a GitHub (or GitLab) repository.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**, pick the repo.
3. Build settings: framework preset **None**, build command **(leave blank)**, output directory **/** (the repo root, since this is a static site).
4. Deploy. You'll get a live URL like `glidepath.pages.dev` — HTTPS/SSL is issued and enforced automatically at no cost, no config needed.

## About "free domain setup"
One honest clarification: **Cloudflare Pages' free tier gives you a subdomain (`yourproject.pages.dev`) with free SSL — it does not include a free custom domain name.** Domain names (e.g. `glidepathchauffeur.com`) are registered through a registrar for a yearly fee (typically $8–15/year, sometimes less for the first year). Once you own a domain — from Cloudflare Registrar or any registrar — attaching it to your Pages site and getting SSL for it is free and takes about 10 minutes (**Workers & Pages → your project → Custom domains → Add**). I can walk you through that step whenever you've picked a domain name.

## Local preview
No server needed — just open `index.html` in a browser. If you want a local server (for cleaner relative-path behavior), run from this folder:
```
python3 -m http.server 8000
```
then visit `http://localhost:8000`.
