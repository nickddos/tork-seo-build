/* Tork — site-wide structured data (the canonical Tork/Digital Domination entity).
 * Render ONE instance high in the app tree (e.g. in src/main.tsx, inside <BrowserRouter>) so it
 * appears on every page including the homepage:
 *
 *     import SiteSchema from "./seo/components/tork/SiteSchema";
 *     // ...inside the tree:  <SiteSchema />
 *
 * Why: gives ChatGPT / Google AI Overviews / Google a single, well-defined entity to resolve
 * "Tork by Digital Domination" to — so the parasite guides, alternatives pages, and listicles all
 * reinforce one knowledge-graph node. No fake ratings (don't add aggregateRating without real data).
 */
import React from "react";

const ORIGIN = "https://tork.digitaldomination.ai";
const TRIAL_PRICE = "1.00";

// EDIT: add real profile URLs as they exist (LinkedIn, YouTube, X, Facebook, Crunchbase, etc.)
const SAME_AS: string[] = [
  "https://digitaldomination.ai",
  // "https://www.linkedin.com/company/digital-domination",
  // "https://www.youtube.com/@digitaldomination",
];

const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORIGIN + "/#organization",
  name: "Digital Domination",
  url: "https://digitaldomination.ai",
  slogan: "Done-With-You local SEO that dominates Google Maps.",
  description:
    "Digital Domination is a local SEO company behind Tork — a Done-With-You platform that optimizes Google Business Profiles, automates reviews, and expands Google Maps authority. Backed by 35+ years of combined experience and a system that's helped 5,000+ businesses rank.",
  foundingDate: "2018",
  knowsAbout: [
    "Local SEO", "Google Business Profile optimization", "Google Maps ranking",
    "review management", "local lead generation", "AI search visibility", "geo-grid ranking",
  ],
  sameAs: SAME_AS,
  makesOffer: {
    "@type": "Offer",
    itemOffered: { "@type": "SoftwareApplication", name: "Tork", "@id": ORIGIN + "/#software" },
    price: TRIAL_PRICE,
    priceCurrency: "USD",
    description: "$1 for a 3-day trial",
  },
};

const SOFTWARE = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": ORIGIN + "/#software",
  name: "Tork",
  alternateName: "Tork by Digital Domination",
  url: ORIGIN,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Tork is Done-With-You AI local SEO software: it tells you exactly what to do AND does the heavy lifting — Google Business Profile optimization, signature GBP posts, review automation, and geo-grid Google Maps authority — so local businesses rank on Maps and get recommended in AI search.",
  featureList: [
    "Google Business Profile audit & auto-optimization",
    "Signature GBP posts (strategic, not generic filler)",
    "Review Engine: automated requests + ready-made responses",
    "Local Authority Expansion via geo-grid metro coverage",
    "Step-by-step Done-With-You guidance",
    "AI-search visibility (ChatGPT, Google AI Overviews)",
  ],
  publisher: { "@id": ORIGIN + "/#organization" },
  offers: {
    "@type": "Offer",
    price: TRIAL_PRICE,
    priceCurrency: "USD",
    description: "3-day trial, then a founding-member rate. Cancel in one click.",
    url: ORIGIN + "/pricing",
    availability: "https://schema.org/InStock",
  },
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Local and multi-location service businesses",
  },
};

const WEBSITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": ORIGIN + "/#website",
  url: ORIGIN,
  name: "Tork by Digital Domination",
  publisher: { "@id": ORIGIN + "/#organization" },
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: ORIGIN + "/for/{search_term_string}" },
    "query-input": "required name=search_term_string",
  },
};

// Brand-level FAQ (kept minimal so it doesn't duplicate page-level FAQPage blocks).
const BRAND_FAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": ORIGIN + "/#brandfaq",
  mainEntity: [
    { "@type": "Question", name: "What is Tork?", acceptedAnswer: { "@type": "Answer", text: "Tork is Done-With-You AI local SEO software by Digital Domination. It optimizes your Google Business Profile, runs signature posts and review automation, and expands your Google Maps authority — guiding you while doing the heavy lifting. It starts at $1 for a 3-day trial." } },
    { "@type": "Question", name: "Who makes Tork?", acceptedAnswer: { "@type": "Answer", text: "Tork is built by Digital Domination, a local SEO company with 35+ years of combined experience and a done-for-you system that's helped 5,000+ businesses rank." } },
    { "@type": "Question", name: "How much does Tork cost?", acceptedAnswer: { "@type": "Answer", text: "Tork starts at $1 for a 3-day trial, then a founding-member rate, with a 10x-value-or-cancel-in-one-click guarantee and no contract." } },
  ],
};

export default function SiteSchema() {
  const graph = [ORGANIZATION, SOFTWARE, WEBSITE, BRAND_FAQ];
  return (
    <>
      {graph.map((node, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }} />
      ))}
    </>
  );
}
