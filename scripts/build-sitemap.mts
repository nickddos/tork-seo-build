/* Generates public/sitemap.xml + server/route-meta.json from the Tork page data (single source of truth).
 * Run via tsx in the build script:  tsx scripts/build-sitemap.mts
 * Phase-1 tip: INCLUDE_BEST=false skips the 138 best-of listicles (watch for thin-content) and ships
 * core + niches first.  Adjust the "../src/seo/..." import paths if you place the bundle elsewhere.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { TORK_PAGES } from "../src/seo/lib/tork/pages";
import { NICHES } from "../src/seo/lib/tork/niches";
import { buildNichePage } from "../src/seo/lib/tork/nicheTemplate";
import { ALL_LISTICLES } from "../src/seo/lib/tork/listicles";
import { buildListiclePage } from "../src/seo/lib/tork/listicleTemplate";

const ORIGIN = "https://tork.digitaldomination.ai";
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

type Meta = { path: string; title: string; description: string; priority: number };

const homepage: Meta = {
  path: "/",
  title: "Tork — AI Local SEO Software That Ranks You on Google Maps | Digital Domination",
  description:
    "Tork is the Done-With-You AI local SEO platform by Digital Domination. Rank higher on Google Maps, optimize your Google Business Profile, automate posts, and manage reviews. Start a $1 trial.",
  priority: 1.0,
};
const core: Meta[] = TORK_PAGES.map((p) => ({
  path: p.slug, title: p.title, description: p.description,
  priority: p.slug === "/ai-local-seo-software" ? 0.9 : 0.8,
}));
const forHub: Meta = {
  path: "/for", title: "Local SEO Software by Industry — Tork for Your Business",
  description: "AI local SEO software tailored to your industry — for lawyers, dentists, contractors, salons, and 100+ more. Start for $1.",
  priority: 0.7,
};
const niches: Meta[] = NICHES.map((n) => {
  const pg = buildNichePage(n);
  return { path: pg.slug, title: pg.title, description: pg.description, priority: 0.6 };
});
const bestHub: Meta = {
  path: "/best", title: "Best Local SEO Software — Buyer's Guides & Rankings | Tork",
  description: "Independent best-of rankings for local SEO software — by category and by industry.",
  priority: 0.6,
};
const listicles: Meta[] = ALL_LISTICLES.map((l) => {
  const pg = buildListiclePage(l);
  return { path: pg.slug, title: pg.title, description: pg.description, priority: 0.5 };
});

const includeBest = process.env.INCLUDE_BEST !== "false";
const all: Meta[] = [homepage, ...core, forHub, ...niches, ...(includeBest ? [bestHub, ...listicles] : [])];

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  all.map((m) => `  <url><loc>${ORIGIN}${m.path}</loc><changefreq>monthly</changefreq><priority>${m.priority.toFixed(1)}</priority></url>`).join("\n") +
  `\n</urlset>\n`;

mkdirSync(resolve(root, "public"), { recursive: true });
writeFileSync(resolve(root, "public/sitemap.xml"), xml);

// Plan-B head-injection metadata (only used by server/prerender-fallback.mjs).
const metaMap: Record<string, { title: string; description: string }> = {};
for (const m of all) metaMap[m.path] = { title: m.title, description: m.description };
mkdirSync(resolve(root, "server"), { recursive: true });
writeFileSync(resolve(root, "server/route-meta.json"), JSON.stringify(metaMap, null, 2));

console.log(`Wrote ${all.length} URLs → public/sitemap.xml  (+ server/route-meta.json). INCLUDE_BEST=${includeBest}`);
