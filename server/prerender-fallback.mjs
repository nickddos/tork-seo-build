/* PLAN B (fallback) — use ONLY if react-snap won't run on Replit (Chromium issues).
 *
 * This Express middleware rewrites the <head> (title, description, canonical, OG) of dist/index.html
 * per request path, so crawlers + AI engines get a correct, unique head even though the body stays
 * JS-rendered. It does NOT expose the page BODY copy/FAQ/tables to non-JS crawlers — that's why
 * react-snap (Plan A) is strongly preferred. Run scripts/build-sitemap.mts first to emit route-meta.json.
 *
 * Wire it into the production Express server that serves the built SPA, BEFORE the SPA catch-all:
 *
 *     import express from "express";
 *     import { injectSeoHead } from "./server/prerender-fallback.mjs";
 *     const app = express();
 *     app.use(injectSeoHead("dist"));                 // <-- before static + catch-all
 *     app.use(express.static("dist", { index: false }));
 *     app.get("*", (_req, res) => res.sendFile(path.resolve("dist/index.html")));
 */
import fs from "node:fs";
import path from "node:path";

const ORIGIN = "https://tork.digitaldomination.ai";
const esc = (s = "") => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function injectSeoHead(distDir = "dist") {
  const indexPath = path.join(distDir, "index.html");
  const metaPath = path.resolve("server/route-meta.json");
  const template = fs.readFileSync(indexPath, "utf8");
  const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));

  return (req, res, next) => {
    // Only handle real page routes (skip assets / files with an extension).
    if (req.method !== "GET" || path.extname(req.path)) return next();
    const key = req.path !== "/" ? req.path.replace(/\/+$/, "") : "/";
    const m = meta[key];
    if (!m) return next(); // unknown route → let the SPA handle it

    const canonical = ORIGIN + key;
    let html = template;
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(m.title)}</title>`);
    html = html.replace(
      /<meta\s+name="description"[^>]*>/i,
      `<meta name="description" content="${esc(m.description)}">`
    );
    // Insert/replace canonical + OG just before </head>.
    const headTags =
      `<link rel="canonical" href="${canonical}">` +
      `<meta property="og:title" content="${esc(m.title)}">` +
      `<meta property="og:description" content="${esc(m.description)}">` +
      `<meta property="og:url" content="${canonical}">` +
      `<meta property="og:type" content="website">`;
    html = html.replace(/<\/head>/i, headTags + "</head>");

    res.set("Content-Type", "text/html; charset=utf-8").send(html);
  };
}
