# Tork Replit Build — make tork.digitaldomination.ai rank for "Tork"

**This is the complete, ready-to-wire buildout.** Paste this README into the Replit Agent and give it
this whole `replit-build/` folder. The agent's job is **install + wire + deploy**, not author — all the
copy, schema, components, and config are done.

Goal: get the subdomain ranking for **Tork** (and the high-intent commercial queries around it) by
fixing the one thing blocking every page, then shipping ~150+ SEO pages that are actually crawlable.

---

## Why nothing ranks today (the diagnosis)

The live site is a **client-side-rendered Vite + React SPA** that serves one empty shell
(`<div id="root"></div>`) for every URL. Verified against production:

- The word **"Tork" appears 0 times** in the homepage's served HTML; the `<title>` is
  `Digital Domination - Local SEO Management Platform`. You can't rank for a brand that isn't on the page.
- `/`, `/ai-local-seo-software`, `/pricing` … all return the **same** `<title>` and an empty body.
- **AI engines (ChatGPT, Perplexity, Google AI Overviews) don't run JavaScript** → they see a blank page.

**The fix:** pre-render every route to static HTML at build (so content is in the HTML), give every
route its own `<head>`, and put "Tork" on the homepage. This bundle does all three.

> **Keyword reality:** the bare word "Tork" is owned by Essity's global hygiene brand (different intent,
> not your buyer). Win the qualified, high-intent brand + category queries first: *"Tork local SEO,"
> "Tork SEO software," "Tork app," "Tork pricing," "Tork reviews," "Tork vs [competitor]," "AI local SEO
> software," "[competitor] alternatives."* All of those are covered by the pages in this bundle.

---

## What's in this bundle

```
src/seo/
  components/tork/TorkBlocks.tsx   # block renderer + <TorkSeoPage> (Vite port: react-router + Helmet)
  components/tork/SiteSchema.tsx   # site-wide brand entity schema (Org + SoftwareApplication + WebSite + brand-FAQ)
  lib/tork/cta.ts                  # ← EDIT: $1-trial URL + trust signals (single source)
  lib/tork/pages.tsx               # the 13 core pages as data (final copy + JSON-LD)
  lib/tork/niches.ts               # 128 industries (data)
  lib/tork/nicheTemplate.tsx       # builds each industry page  → /for/[niche]
  lib/tork/tools.ts                # ranked provider data for the listicles (real facts)
  lib/tork/listicles.ts            # category + industry "Best X" topics
  lib/tork/listicleTemplate.tsx    # builds each listicle (AI-citation format) → /best/[topic]
  styles/tork-seo.css              # self-contained, themable styles (CSS vars at top)
  SeoHead.tsx                      # per-route <head> via react-helmet-async (NEW)
  HomeSeo.tsx                      # homepage SEO block — puts "Tork" on "/" (NEW)
  TorkRoutes.tsx                   # react-router route registry for every Tork page (NEW)
  hubs/ForHub.tsx, BestHub.tsx, NicheRoute.tsx, BestTopicRoute.tsx   # hubs + dynamic routes (NEW)
src/main.seo.example.tsx           # reference: the 4 edits for the app's real src/main.tsx
scripts/build-sitemap.mts          # generates public/sitemap.xml + server/route-meta.json from the data
server/prerender-fallback.mjs      # PLAN B only (Express head-injection if react-snap won't run)
package.snippet.json               # deps + scripts + reactSnap config to MERGE into package.json
```

Routes shipped: **13 core** (3 pillars + alternatives hub + 7 alternatives + pricing + reviews) **+
`/for` hub + 128 industry pages + `/best` hub + ~138 listicles**. Plus the homepage SEO fix.

---

## Install & wire (do these in order)

### 1. Copy the bundle in
Copy `src/seo/` into the app's `src/` (so it's `src/seo/...`). Copy `scripts/` and `server/` to the
project root. If the project uses a path alias like `@/`, you can import via `@/seo/...`; otherwise use
the relative imports shown in each file.

### 2. Install deps + merge package.json
Merge `package.snippet.json` into `package.json` (don't overwrite). It adds `react-helmet-async`,
`react-snap` (dev), `tsx` (dev), the `build`/`postbuild` scripts, and the `reactSnap` config.
`react-router-dom` is probably already installed — keep the app's version.
```bash
npm i react-helmet-async && npm i -D react-snap tsx
```

### 3. Edit src/main.tsx (4 changes — see src/main.seo.example.tsx)
1. Wrap the app in `<HelmetProvider>` (from react-helmet-async).
2. **Hydrate** instead of render when react-snap pre-rendered into `#root` (see the `hasChildNodes()`
   snippet) — prevents a flash/double-render.
3. Render `<SiteSchema />` once inside `<BrowserRouter>` so the brand entity schema is on every page.
4. `import "./seo/styles/tork-seo.css";`

### 4. Register routes (in src/App.tsx, alongside the app's own routes)
```tsx
import { torkRouteElements } from "./seo/TorkRoutes";
// inside <Routes>:
<Route path="/" element={<Home />} />   {/* existing homepage */}
{/* ...other app routes... */}
{torkRouteElements}
```
(If the app uses `createBrowserRouter`/`useRoutes`, import `torkRouteObjects` and spread it instead.)
None of the Tork routes is `/`, so they never collide with the existing homepage.

### 5. Fix the homepage (this is what makes "Tork" rank)
In the existing `Home`/landing component:
- Render `<HomeSeo />` (from `./seo/HomeSeo`) — it sets the `<title>`/meta and adds crawlable brand copy.
- Make sure the homepage's **main visible `<h1>` contains the word "Tork"** (e.g. *"Tork: AI Local SEO
  Software to Dominate Google Maps"*). Keep exactly ONE `<h1>` — if your hero already has one, pass
  `<HomeSeo renderHeading={false} />`.
- Also update the static `<title>` in `index.html` to start with "Tork" (fallback before JS/Helmet).

### 6. Set the two real values
- `src/seo/lib/tork/cta.ts` → `TRIAL_HREF` = the **real existing $1-trial signup/checkout URL** (currently
  the placeholder `/start`). Confirm `TRIAL_LABEL` and add the brand accent via the CSS vars in
  `styles/tork-seo.css` (`--tork-accent`, etc.).
- In `src/seo/lib/tork/pages.tsx`: set `[FOUNDING_RATE]` on the pricing page to the live monthly price,
  and handle the `/reviews` `[REAL_QUOTE]`/`[REAL_RESULT]` placeholders — **leave the honest "collecting
  results" fallback and do NOT add AggregateRating/star schema or invent reviews** (fake review schema
  risks a Google penalty).

### 7. Build (sitemap + prerender happen automatically)
`npm run build` runs: `tsx scripts/build-sitemap.mts` (writes `public/sitemap.xml` + `server/route-meta.json`)
→ `vite build` → `react-snap` (pre-renders every route in the `reactSnap.include` list and everything they
link to). Keep the existing `robots.txt` (it already allows all + points at the sitemap).

**Replit/Chromium gotcha:** react-snap drives headless Chromium. On Replit add `pkgs.chromium` to
`replit.nix`, and set `PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true` + `PUPPETEER_EXECUTABLE_PATH=$(which chromium)`.
If Chromium can't be made to run, use **Plan B** (`server/prerender-fallback.mjs`) instead — it injects the
correct `<head>` per route server-side (head-only; less ideal than full prerender, but bulletproof on Replit).

---

## Phasing (recommended)

1. **Phase 1 (ship first):** homepage fix + 13 core pages + `/for` hub + 128 industry pages. Build with
   `INCLUDE_BEST=false npm run build` to skip the listicles initially. This is the high-value, low-risk set.
2. **Phase 2:** the `/best` listicles. The 128 *industry* listicles reuse the same tool set with
   per-industry tailoring — watch Search Console for thin-content/cannibalization vs. the `/for` pages;
   `noindex` the lowest-value ones if flagged, keep the ~10 category guides + high-value industries.

---

## After deploy (off-page — do this)

1. **Google Search Console** (the verification meta `lv91…` is already on the site): Sitemaps → resubmit
   `https://tork.digitaldomination.ai/sitemap.xml`; then URL Inspection → **Request Indexing** on `/`,
   `/ai-local-seo-software`, `/pricing`, `/reviews`.
2. **Bing Webmaster Tools:** add the site + submit the same sitemap (Bing powers ChatGPT search).
3. Add real social profile URLs to `SAME_AS` in `SiteSchema.tsx` as they exist (strengthens the brand entity).

---

## Acceptance criteria — verify the way a crawler sees it (HTML only, no JS)

```bash
# THE key check — must go from 0 to many:
curl -s https://tork.digitaldomination.ai/ | grep -c -i "tork"                 # expect: many, not 0
curl -s https://tork.digitaldomination.ai/ | grep -o "<title>[^<]*</title>"    # must START with "Tork"
curl -s https://tork.digitaldomination.ai/ | grep -o "<h1[^>]*>[^<]*</h1>"     # must contain "Tork"

# Each route serves its OWN unique title + real body (today they're all identical):
curl -s https://tork.digitaldomination.ai/ai-local-seo-software | grep -o "<title>[^<]*</title>"
curl -s https://tork.digitaldomination.ai/pricing               | grep -o "<title>[^<]*</title>"

# JSON-LD present in the raw HTML:
curl -s https://tork.digitaldomination.ai/ | grep -c "application/ld+json"     # expect >= 1
```

- [ ] Homepage served HTML contains "Tork" in `<title>`, `<h1>`, and body copy; SiteSchema JSON-LD present.
- [ ] Every route (core + `/for/*` + `/best/*`) renders full body + unique title/description/canonical with
      JavaScript disabled (`dist/<route>/index.html` is a real page, not an empty `#root`).
- [ ] `TRIAL_HREF` points to the real $1-trial action; CTA appears in hero, mid-page, and end; sticky
      mobile CTA shows on mobile; comparison tables don't overflow at 375px.
- [ ] `/reviews` has **no** AggregateRating/star schema; competitor facts unchanged; `[FOUNDING_RATE]` set.
- [ ] All routes in `sitemap.xml`; sitemap resubmitted in GSC; indexing requested for the 4 priority URLs.
- [ ] JSON-LD validates in Google's Rich Results Test. Lighthouse mobile: SEO 100, Performance ≥ 85, A11y ≥ 95.
- [ ] GA4 (`G-V3PCKD1YQX`) + Meta Pixel still fire once on real visits; no console errors.

> The single most important check: `curl -s https://tork.digitaldomination.ai/ | grep -c -i tork` must go
> from **0 → many**. If it's still 0, the prerender didn't take and nothing else matters yet.

---

## Companion docs in this folder's parent (`output/tork/`)
- `REPLIT-RANK-TORK.md` — the technical-fix narrative (prerender + homepage), if you want the "why" in prose.
- `REPLIT-HANDOFF.md` + the per-page `.md` files — the original content brief (the copy is already baked
  into `lib/tork/pages.tsx`, so you don't need to re-enter it; these are reference).
