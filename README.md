# Gabriel Padilla · Language Lessons

Landing page for Gabriel Padilla's one-to-one English and Spanish teaching, with an embedded adaptive CEFR placement test (A1 to C2).

## Stack

Static site: vanilla HTML/CSS/JS, no build step, no dependencies. Deployable to any static host (GitHub Pages, Netlify, Vercel).

## Structure

- `index.html` — the whole page (hero, how-it-works, test, about, testimonials, FAQ, booking)
- `css/styles.css` — design tokens + styles
- `js/questions.js` — question bank (2 languages × 6 CEFR levels × 5 questions) + result copy
- `js/engine.js` — adaptive staircase engine (clear a level with 2/2 or 2/3 correct to advance)
- `js/main.js` — UI wiring, booking form, `CONFIG` (booking email + optional Calendly URL)

## Before public launch

1. Set `CONFIG.bookingEmail` in `js/main.js` to Gabriel's real address (or set `CONFIG.calendlyUrl` to a scheduling link).
2. Replace the sample testimonials in `index.html` with real student quotes.
3. Replace the "GP" placeholder block with a real photo of Gabriel.
4. Review the free-trial offer wording (currently: free 30-minute trial lesson).

## Run locally

Any static server, e.g. `python3 -m http.server 4621` in this directory.
