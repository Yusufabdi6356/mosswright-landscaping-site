# Mosswright Landscape Co. — marketing website

**Live demo:** https://business-website-seven-sigma.vercel.app (demo mode, made-up data)

![Mosswright home page at desktop width](proof/screens/home-1440.png)

**Design direction.** A landscape designer's drawing set: cool drafting-paper neutrals, spruce-green ink, one survey-flag pink for actions.
**Type.** Young Serif for display, Atkinson Hyperlegible for body text (both through `next/font`), on a 1.25 scale from a 17 px body.
**Shape.** 3 px corners on drawings, 8 px on fields, 14 px on panels, pill buttons; every illustration is SVG in plan-drawing style.

A six-page website for a fictional landscaping business. Mosswright, the town of Wrenhollow and every person, phone number and price on the site are made up. Phone numbers use the reserved 555-01xx range and email uses `.example`.

## Pages and features

| Page | What it has |
|---|---|
| Home `/` | Hero with an animated SVG planting plan (draws once, off under `prefers-reduced-motion`), plant schedule, services with "from" prices, numbered process, three testimonials labelled as samples, call-to-action band |
| Services `/services` | Five services, each with a "from" price, timeline, what is included and a "Get a quote" link that preselects that service in the quote form |
| About `/about` | Working rules, team, SVG service-area map |
| Gallery `/gallery` | Six hand-built SVG project drawings with alt text. No photographs anywhere on the site |
| Contact `/contact` | Form with client-side validation, error summary that takes focus, inline errors tied to fields with `aria-describedby`, loading state and a success state |
| Get a quote `/quote` | Four-step form: services, yard, budget and timing, contact details with a review panel and edit links. Validates each step, accepts `?service=<slug>`, requires a phone number only when "Call me" is chosen, and shows a summary with the total of starting prices on success |

Also: responsive header with a mobile menu (focus trap, Escape to close, closes on navigation, background made `inert`), skip link, visible focus states, per-page title, description, canonical and Open Graph/Twitter tags, `sitemap.xml`, `robots.txt`, LocalBusiness JSON-LD on every page, a 404 page, and an Open Graph image.

## Run it

Requires Node 20+ (built and tested on Node 24).

```bash
npm install
npm run dev        # http://localhost:3105
npm run build      # production build
npm start          # serve the build on port 3105
npm run typecheck
npm run verify     # after a build: Playwright + installed Microsoft Edge checks, writes ./proof
```

`npm run verify` uses `playwright-core` with `channel: 'msedge'`, so it needs Microsoft Edge installed. It does not download a browser. It starts `next start` on port 3105 and stops it at the end.

`node scripts/og.mjs` regenerates `public/og-image.png` from the built home page.

## Demo mode and live mode

Everything works in demo mode with no keys. Both forms validate in the browser, wait about 0.7 s and show a success screen. **Nothing is sent anywhere**, and the success screens say so.

For a live site you would:

- set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) so canonical links, Open Graph URLs, the sitemap and JSON-LD use the real domain (it falls back to `https://mosswright.example`);
- swap `fakeSend()` in `src/lib/validate.ts` for a POST to a form service or a route handler that emails the business. That part is not built.

| Env var | Purpose | Required |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public base URL for SEO tags | No (demo default) |

## Stack

Next.js 16 (App Router, all pages static), TypeScript, Tailwind CSS 4, lucide-react icons. Dev only: `playwright-core` and `@axe-core/playwright`. Vercel-ready: no runtime file writes, no background processes.

## Verification (see `proof/`)

| Check | Result | Evidence |
|---|---|---|
| `npm run build` | passes, 10 static routes | `proof/build-output.txt` |
| No horizontal overflow (`scrollWidth <= innerWidth`) on 6 pages at 320, 375, 768, 1440 | 24 of 24 pass | `proof/overflow.json` |
| Mobile menu at 320, 375, 768 opens, closes with Escape, navigates and closes; desktop nav at 1440 | 4 of 4 pass | `proof/menu-check.json`, `proof/menu/` |
| axe-core (WCAG 2.0/2.1 A and AA plus best practice) on 6 pages at 375 and 1440 | 0 violations in 12 runs | `proof/axe-results.json`, `proof/axe-summary.txt` |
| Contact form: empty submit flags 4 fields, valid submit shows success (375 and 1440) | pass | `proof/forms-check.json`, `proof/forms/contact-*` |
| Quote form: preselect from URL, step errors, phone required for "Call me", success with $2,050 total (375 and 1440) | pass | `proof/forms-check.json`, `proof/forms/quote-*` |
| Metadata, Open Graph, canonical, JSON-LD on every page; sitemap lists 6 URLs; robots points to sitemap | pass | `proof/seo-check.json`, `proof/sitemap.xml.txt`, `proof/robots.txt.txt` |
| Overall | 0 failures | `proof/verify-summary.json` |

## Screenshots

- `proof/screens/<page>-<width>.png`: every page (home, services, about, gallery, contact, quote) at 320, 375, 768 and 1440 px, full page
- `proof/menu/menu-open-<width>.png` and `menu-closed-after-nav-<width>.png` at 320, 375, 768
- `proof/forms/contact-errors-*.png`, `contact-success-*.png`
- `proof/forms/quote-step1-*.png`, `quote-step2-errors-*.png`, `quote-step4-review-*.png`, `quote-success-*.png`
- `proof/forms/focus-skip-link-1440.png`, `focus-nav-link-1440.png`: visible keyboard focus

Screenshots are taken with reduced motion on, so the hero plan shows its finished state.

## Known gaps

- The forms do not send anything; there is no backend, spam protection or email delivery.
- Tested only in Microsoft Edge (Chromium). Firefox and Safari, real phones and screen readers were not tested.
- axe-core finds roughly a third to a half of accessibility problems; no manual screen-reader pass was done.
- The `design-taste-frontend` skill was read and its finish rules were applied by hand (hover lift on cards, pressed buttons, one hero entrance, equal content edges). Its photo pipeline and finish gate were not run: the brief asks for SVG illustrations instead of photographs, and the gate installs a stop hook, which the design guide rules out.
- The testimonials are placeholder text and say so on the page.
- One run of `npm run verify` stalled and had to be stopped; the rerun right after it passed with 0 failures (`proof/verify-output.txt`). Some locators in the script have no explicit timeout, so a slow machine can make it hang instead of failing fast.
