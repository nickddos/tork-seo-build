/* Tork SEO — per-route <head> manager (react-helmet-async).
 * react-snap bakes whatever Helmet renders into each route's static HTML <head> at build time,
 * so crawlers + AI engines see a unique title/description/canonical without running JS.
 */
import { Helmet } from "react-helmet-async";

const ORIGIN = "https://tork.digitaldomination.ai";

type Props = {
  title: string;
  description: string;
  path: string;               // e.g. "/pricing" or "/"
  jsonLd?: object | object[]; // optional extra schema (page schema is usually rendered in the body)
  ogTitle?: string;
  ogDescription?: string;
  noindex?: boolean;
};

export default function SeoHead({ title, description, path, jsonLd, ogTitle, ogDescription, noindex }: Props) {
  const canonical = ORIGIN + (path === "/" ? "/" : "/" + path.replace(/^\/+|\/+$/g, ""));
  const blocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
  // Brand guarantee: every <title> must contain "Tork" (hard SEO requirement). Mirrors TorkBlocks' ensureTork.
  const brandedTitle = /tork/i.test(title) ? title : `${title} | Tork`;
  return (
    <Helmet>
      <title>{brandedTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {noindex && <meta name="robots" content="noindex,follow" />}
      <meta property="og:title" content={ogTitle || brandedTitle} />
      <meta property="og:description" content={ogDescription || description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Tork by Digital Domination" />
      <meta name="twitter:card" content="summary_large_image" />
      {blocks.map((b, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(b)}</script>
      ))}
    </Helmet>
  );
}
