/* Tork SEO — niche page template (programmatic SEO, "[product] for [audience]" playbook).
 * One template builds every niche page from a Niche record in niches.ts.
 * Each page is differentiated by niche-specific fields (pain, customers, GBP category, services,
 * search terms) woven through multiple sections + niche FAQ — not a variable-swap, to avoid thin content.
 */
import type { Page, Block } from "../../components/tork/TorkBlocks";
import { NICHES, type Niche } from "./niches";

const ORIGIN = "https://tork.digitaldomination.ai";

function siblingsOf(n: Niche): Niche[] {
  return NICHES.filter((x) => x.category === n.category && x.slug !== n.slug).slice(0, 2);
}

export function buildNichePage(n: Niche): Page {
  const slug = "/for/" + n.slug;
  const sing = n.singular;
  const Audience = n.name; // plural Title Case, e.g. "Personal Injury Lawyers"
  const aiQ = `Who is the best ${sing} near me?`;
  const nearMe = `${sing} near me`;

  const faqItems = [
    { q: `How do ${Audience.toLowerCase()} show up higher on Google Maps?`, a: `Google ranks local businesses on relevance, distance, and prominence. For a ${sing}, that means a complete, correctly-categorized Google Business Profile (primary category "${n.gbpCategory}"), a steady flow of recent reviews from ${n.customers}, accurate citations, and consistent activity. Tork automates all of these and tells you the next step — built from the system that's helped 5,000+ businesses rank.` },
    { q: `Can Tork help my ${sing} show up in ChatGPT and Google AI search?`, a: `Yes. AI answer engines (ChatGPT, Google AI Overviews, Gemini, Perplexity) pull local recommendations from the same signals that power Google Maps — your Business Profile, your reviews, and authoritative mentions across the web. By strengthening those signals, Tork makes your ${sing} more likely to be the name AI recommends when someone asks "${aiQ}"` },
    { q: `How much does local SEO software for ${Audience.toLowerCase()} cost?`, a: `Most local SEO tools run $39–$99/mo. Tork starts at $1 for a 3-day trial, then a founding-member rate — a fraction of the $2,500–$10,000/mo agencies charge for done-for-you local SEO. Cancel in one click.` },
    { q: `Is Tork better than hiring a marketing agency for my ${sing}?`, a: `Agencies cost $1,000–$10,000/mo and you stay dependent on them. Tork is Done-With-You: it does the heavy lifting AND shows you exactly what to do, so you get the agency outcome at a fraction of the cost and keep the system even if you cancel.` },
  ];

  const blocks: Block[] = [
    { type: "hero", h1: `Tork — AI Local SEO Software for ${Audience}`, subhead: `Get your ${sing} found on Google Maps — and recommended in AI search like ChatGPT and Google AI Overviews — without hiring an agency. Tork optimizes your Google Business Profile, runs signature posts and reviews on autopilot, and tells you exactly what to do next. It's the Done-With-You system that's helped 5,000+ businesses rank.`, primaryCta: "Start your $1 trial", riskReversal: "3-day trial. 10x value or cancel in one click." },
    { type: "trustBar" },
    { type: "answerBox", md: `**How do ${Audience.toLowerCase()} get found on Google Maps and in AI search?** ${Audience} earn local visibility by optimizing their Google Business Profile (primary category "${n.gbpCategory}"), collecting steady recent reviews from ${n.customers}, building consistent citations, and staying active. Those same signals are what AI engines like ChatGPT and Google AI Overviews use to recommend a "${sing}." Tork is Done-With-You software that builds all of them for you — automation plus step-by-step guidance — starting at $1.` },
    { type: "prose", heading: `Why ${Audience.toLowerCase()} can't rely on a website alone`, md: `${n.pain} Most ${Audience.toLowerCase()} have a website — but ${n.customers} searching "${nearMe}" decide from the Google Map Pack and, increasingly, from a one-line AI answer. If your ${sing} isn't optimized to win those, you're handing the call to the competitor who is.\n\nTork fixes that — and it's built to be a **long-term** solution that compounds, not a temporary boost that fades when you stop paying.` },
    { type: "prose", heading: `What your future ${n.customers} are actually searching`, md: `- **On Google:** "${nearMe}", "best ${sing}", and "${sing} open now" — searches with high intent that land in the Map Pack.\n- **In AI search:** ${n.customers} now ask ChatGPT, Gemini, and Google's AI directly — "${aiQ}" — and act on the single name it returns.\n\nBoth surfaces reward the same thing: a strong, active Google Business Profile and real reviews. Tork builds both.` },
    { type: "prose", heading: `Built for the way ${Audience.toLowerCase()} get chosen`, md: `Tork tailors your profile to your specialty:\n\n- **Primary category & services:** set to "${n.gbpCategory}" and stocked with the services ${n.customers} look for — ${n.services}.\n- **Signature GBP posts nobody else is doing:** strategic posts that build topical authority for a ${sing}, not generic filler.\n- **Review Engine:** automated review requests to your happy ${n.customers}, plus ready-made responses to every review.\n- **Geo-grid authority:** expand visibility across your whole service area, neighborhood by neighborhood.` },
    { type: "prose", heading: "Showing up in AI search (ChatGPT, Google AI Overviews, Gemini)", md: `AI answer engines don't invent local recommendations — they pull them from your Google Business Profile, your reviews, and authoritative mentions of your business across the web. That makes AI visibility a downstream effect of strong local SEO. Tork builds exactly those signals, so when someone asks an AI for a "${sing}," your name is in the answer set.` },
    { type: "table", caption: `Tork vs. the alternatives for ${Audience.toLowerCase()}`, headers: ["What you need", "Tork", "DIY tools", "Marketing agency"], rows: [
      ["Optimizes your Google Business Profile", "✅ Auto + guided", "⚠️ You do it", "✅ They do it"],
      ["Helps you rank in AI search", "✅ Builds the signals", "❌", "⚠️ Varies"],
      ["Review automation for your patients/clients", "✅ Included", "⚠️", "✅"],
      ["Tells you the next step", "✅ Done-With-You", "❌", "✅ (they decide)"],
      ["You keep the system", "✅", "⚠️", "❌"],
      ["Starting price", "**$1 / 3 days**", "$39–$99/mo", "$1,000–$10,000/mo"],
    ] },
    { type: "ctaBand", headline: `Be the ${sing} Google — and AI — recommends.`, ctaLabel: "Start your $1 trial", riskReversal: "Cancel in one click. You risk a dollar." },
    { type: "faq", items: faqItems },
    { type: "relatedLinks", links: [
      ...siblingsOf(n).map((s) => ({ label: `Local SEO for ${s.name}`, href: "/for/" + s.slug })),
      { label: "All industries", href: "/for" },
      { label: "AI local SEO software", href: "/ai-local-seo-software" },
      { label: "Pricing", href: "/pricing" },
      { label: "Reviews", href: "/reviews" },
    ] },
  ];

  return {
    slug,
    blocks,
    title: `Local SEO for ${Audience} — Rank on Google Maps & AI Search | Tork`,
    description: `AI local SEO software for ${Audience.toLowerCase()}. Get found on Google Maps and recommended in ChatGPT & Google AI search — Done-With-You, built from a $10K/mo agency system. Start for $1.`,
    breadcrumb: [{ name: "Industries", href: "/for" }, { name: Audience, href: slug }],
    jsonLd: [
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Industries", item: ORIGIN + "/for" },
        { "@type": "ListItem", position: 2, name: Audience, item: ORIGIN + slug },
      ] },
      { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Tork", applicationCategory: "BusinessApplication", operatingSystem: "Web", description: `Done-With-You AI local SEO software for ${Audience.toLowerCase()} — Google Business Profile optimization, reviews, and Google Maps + AI search visibility.`, offers: { "@type": "Offer", price: "1.00", priceCurrency: "USD", description: "3-day trial" } },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqItems.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
}

export function buildAllNichePages(): Page[] {
  return NICHES.map(buildNichePage);
}
