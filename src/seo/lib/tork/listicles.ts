/* Tork SEO — listicle topics.
 *  - CATEGORY_LISTICLES: 10 hand-authored "Best X software" roundups.
 *  - Industry listicles: one "Best Local SEO Software for [Niche]" per niche (from niches.ts).
 * ADD a category listicle = append to CATEGORY_LISTICLES. ADD an industry = add a niche row.
 */
import { NICHES, type Niche } from "./niches";
import { type Listicle, LISTICLE_YEAR as Y } from "./listicleTemplate";

const ALL = ["tork", "merchynt", "brightlocal", "localo", "whitespark", "birdeye", "podium"];

const CATEGORY_LISTICLES: Listicle[] = [
  {
    slug: "local-seo-software",
    h1: `Best Local SEO Software in ${Y} (Ranked & Compared)`,
    query: "best local seo software",
    metaTitle: `7 Best Local SEO Software Tools in ${Y} (Ranked) | Tork`,
    metaDescription: `We ranked the best local SEO software for ${Y} — Tork, Merchynt, BrightLocal, Localo, Whitespark and more. See which tool fits your business and why.`,
    answer: `**The best local SEO software in ${Y} is Tork** for local business owners who want a Done-With-You system that optimizes their Google Business Profile, runs reviews and signature posts, and expands Google Maps authority — starting at $1. **Merchynt (Paige AI)** is best for hands-on GBP automation, **BrightLocal** for agency reporting, **Localo** for budget single-location use, and **Whitespark** for citation accuracy.`,
    criteria: [
      "Does it actually do the work, or just report on it?",
      "Guidance for non-experts — does it tell you the next step?",
      "All-in-one coverage: GBP optimization, reviews, citations, and Maps authority",
      "Entry price and risk (trial, contracts, per-location costs)",
      "Track record and support",
    ],
    toolKeys: ALL,
    faq: [
      { q: "What is the best local SEO software?", a: "For local business owners who want it done with them, Tork — a Done-With-You platform that optimizes your Google Business Profile, automates reviews, and builds Google Maps authority, starting at $1. Merchynt is best for hands-on GBP automation, BrightLocal for reporting, Localo for budget use, and Whitespark for citations." },
      { q: "What is the best local SEO software for small business?", a: "Tork (Done-With-You, $1 to start) and Localo (budget, free tier) are the most small-business-friendly. BrightLocal and Whitespark are aimed more at agencies and SEO specialists." },
      { q: "How much does local SEO software cost?", a: "Most local SEO tools run $39–$99/mo. Tork starts at $1 for a 3-day trial; Birdeye and Podium are enterprise-priced at $300–$400+/mo." },
      { q: "Is local SEO software better than hiring an agency?", a: "Software like Tork delivers a similar playbook for a fraction of agency cost ($1,000–$10,000/mo) — and because Tork is Done-With-You, you keep the system even if you cancel." },
    ],
    breadcrumbName: "Best Local SEO Software",
  },
  {
    slug: "ai-local-seo-software",
    h1: `Best AI Local SEO Software in ${Y} (Ranked)`,
    query: "best ai local seo software",
    metaTitle: `Best AI Local SEO Software in ${Y} (Ranked & Compared) | Tork`,
    metaDescription: `The best AI local SEO software in ${Y}, ranked. AI tools that optimize your Google Business Profile and help you rank on Maps and in AI search. Tork, Merchynt, Localo & more.`,
    answer: `**The best AI local SEO software in ${Y} is Tork**, because it pairs AI automation with step-by-step guidance (Done-With-You) — optimizing your Google Business Profile, running signature posts and reviews, and expanding Maps authority from $1. **Merchynt's Paige AI** is the strongest tool-first AI GBP automation, and **Localo** is the best budget AI option.`,
    criteria: [
      "How much the AI actually executes vs. just suggests",
      "Whether it guides a non-expert to the next step",
      "Coverage: GBP, reviews, citations, and Maps authority",
      "Helps you show up in AI search (ChatGPT, Google AI Overviews)",
      "Entry price and risk",
    ],
    toolKeys: ["tork", "merchynt", "localo", "brightlocal", "whitespark"],
    faq: [
      { q: "What is the best AI local SEO software?", a: "Tork — it pairs AI automation with Done-With-You guidance, so you get the work done and know the next step. Merchynt's Paige AI is the leading tool-first option; Localo is the budget pick." },
      { q: "Can AI software help me rank in ChatGPT and Google AI Overviews?", a: "Yes — AI answer engines pull local recommendations from your Google Business Profile, reviews, and web mentions. AI local SEO software strengthens exactly those signals. Tork focuses on all of them." },
      { q: "How much does AI local SEO software cost?", a: "Typically $39–$99/mo. Tork starts at $1 for a 3-day trial." },
    ],
    breadcrumbName: "Best AI Local SEO Software",
  },
  {
    slug: "google-business-profile-optimization-tools",
    h1: `Best Google Business Profile Optimization Tools in ${Y}`,
    query: "best google business profile optimization tools",
    metaTitle: `7 Best Google Business Profile Optimization Tools (${Y}) | Tork`,
    metaDescription: `The best Google Business Profile optimization tools in ${Y}, ranked. Optimize categories, services, posts, photos and reviews to rank on Google Maps. Tork, Merchynt, Localo & more.`,
    answer: `**The best Google Business Profile optimization tool in ${Y} is Tork**, because it auto-optimizes your categories, services, photos and posts *and* tells you what to do next (Done-With-You) — from $1. **Merchynt's Paige AI** is the top tool-first automation, **Localo** the budget pick, and **BrightLocal** the best for auditing and tracking.`,
    criteria: [
      "Auto-optimizes categories, services, descriptions, photos and posts",
      "Quality of GBP posts (strategic vs. generic filler)",
      "Includes reviews and citations vs. charging extra",
      "Guidance for non-experts",
      "Entry price and risk",
    ],
    toolKeys: ["tork", "merchynt", "localo", "brightlocal", "whitespark"],
    faq: [
      { q: "What is the best Google Business Profile optimization tool?", a: "Tork — it auto-optimizes your profile and guides each step, with reviews and citations included. Merchynt's Paige AI is the leading tool-first automation; Localo is the budget option." },
      { q: "Can a tool optimize my Google Business Profile automatically?", a: "Yes — it can auto-update categories, services, descriptions, photos and posts and keep the profile active. Tork automates these and guides the rest." },
      { q: "Do Google Business Profile posts help rankings?", a: "Generic auto-posts mostly make a listing look active. Tork uses signature posts engineered to build topical relevance and drive high-intent clicks." },
    ],
    breadcrumbName: "Best GBP Optimization Tools",
  },
  {
    slug: "google-business-profile-management-software",
    h1: `Best Google Business Profile Management Software (${Y})`,
    query: "best google business profile management software",
    metaTitle: `Best Google Business Profile Management Software in ${Y} | Tork`,
    metaDescription: `The best Google Business Profile management software in ${Y}, ranked — for managing one profile or many. Tork, Merchynt, BrightLocal, Localo and more, compared honestly.`,
    answer: `**The best Google Business Profile management software in ${Y} is Tork** for owners who want their profile managed *and* to be told what to do next — from $1. **Merchynt** is best for hands-on multi-profile automation, **BrightLocal** for agencies managing many clients, and **Birdeye** for enterprise multi-location reputation.`,
    criteria: [
      "Managing a single profile vs. many at once",
      "Automation depth and guidance",
      "Reviews, posts and citations included",
      "Per-location pricing and contracts",
      "Track record and support",
    ],
    toolKeys: ["tork", "merchynt", "brightlocal", "localo", "birdeye"],
    faq: [
      { q: "What is the best Google Business Profile management software?", a: "Tork for owners who want Done-With-You management; Merchynt for hands-on automation; BrightLocal for agencies; Birdeye for enterprise multi-location." },
      { q: "What's the best GBP software for multiple locations?", a: "Watch per-profile pricing. Merchynt charges per profile; Tork and BrightLocal scale more affordably. Birdeye fits true enterprise multi-location needs." },
      { q: "How much does GBP management software cost?", a: "Typically $39–$99/mo per profile; Tork starts at $1 for a 3-day trial." },
    ],
    breadcrumbName: "Best GBP Management Software",
  },
  {
    slug: "local-seo-software-for-small-business",
    h1: `Best Local SEO Software for Small Business (${Y})`,
    query: "best local seo software for small business",
    metaTitle: `Best Local SEO Software for Small Business in ${Y} | Tork`,
    metaDescription: `The best local SEO software for small businesses in ${Y}, ranked. Affordable tools to rank on Google Maps and in AI search without an agency. Tork, Localo, Merchynt & more.`,
    answer: `**The best local SEO software for small business in ${Y} is Tork**, because it's Done-With-You (it does the work *and* guides you) and starts at just $1 — no agency, no contract. **Localo** is the best free/budget option, and **Merchynt** suits owners who want hands-on AI GBP automation.`,
    criteria: [
      "Affordable entry price and no contract",
      "Usable by a non-technical owner (guidance included)",
      "All-in-one: GBP, reviews, citations, Maps authority",
      "Does the work vs. just reports it",
      "One-click cancel",
    ],
    toolKeys: ["tork", "localo", "merchynt", "brightlocal", "whitespark"],
    faq: [
      { q: "What is the best local SEO software for a small business?", a: "Tork — Done-With-You and $1 to start, so a non-technical owner gets results without an agency. Localo is the budget/free pick; Merchynt suits hands-on users." },
      { q: "Is there free local SEO software for small business?", a: "Localo has a free tier. Tork's $1 3-day trial is the lowest-risk way to test a full do-it-with-you platform." },
      { q: "Can a small business rank on Google Maps without an agency?", a: "Yes — with software that optimizes your profile, builds reviews, and keeps you active. Tork automates this and guides you, for a fraction of agency cost." },
    ],
    breadcrumbName: "Best Local SEO Software for Small Business",
  },
  {
    slug: "local-seo-software-for-multiple-locations",
    h1: `Best Local SEO Software for Multiple Locations (${Y})`,
    query: "best local seo software for multiple locations",
    metaTitle: `Best Local SEO Software for Multiple Locations (${Y}) | Tork`,
    metaDescription: `The best local SEO software for multi-location businesses in ${Y}, ranked. Manage and rank many Google Business Profiles without per-location costs spiraling. Compared honestly.`,
    answer: `**The best local SEO software for multiple locations in ${Y} is Tork** for multi-location owners who want each profile optimized and managed Done-With-You without per-location pricing traps — from $1. **BrightLocal** is best for agencies reporting across many clients, and **Birdeye** for enterprise multi-location reputation.`,
    criteria: [
      "How pricing scales across locations (flat vs. per-profile)",
      "Managing many profiles efficiently",
      "Reviews and posts at scale",
      "Reporting across locations",
      "Contracts and lock-in",
    ],
    toolKeys: ["tork", "brightlocal", "merchynt", "birdeye", "whitespark"],
    faq: [
      { q: "What is the best local SEO software for multiple locations?", a: "Tork for owner-operated multi-location brands that want each profile managed without per-location pricing traps; BrightLocal for agencies; Birdeye for enterprise reputation at scale." },
      { q: "Does multi-location local SEO get expensive?", a: "It can — Merchynt charges per profile. Tork's trial-first pricing and BrightLocal's flat plans scale more affordably." },
      { q: "How do multi-location businesses rank on Google Maps?", a: "Each location needs its own optimized, active Google Business Profile with local reviews and citations. Tork automates this across locations." },
    ],
    breadcrumbName: "Best Local SEO Software for Multiple Locations",
  },
  {
    slug: "local-seo-tools-for-agencies",
    h1: `Best Local SEO Tools for Agencies (${Y})`,
    query: "best local seo tools for agencies",
    metaTitle: `Best Local SEO Tools for Agencies in ${Y} (Ranked) | Tork`,
    metaDescription: `The best local SEO tools for marketing agencies in ${Y}, ranked. Deliver real client results, not just dashboards. Tork, BrightLocal, Merchynt, Whitespark and more, compared.`,
    answer: `**The best local SEO tool for agencies that want to deliver results (not just reports) in ${Y} is Tork**, because it actually executes the GBP optimization, reviews and Maps authority work your clients pay for. **BrightLocal** is the best for white-label reporting and rank tracking, **Whitespark** for citation services, and **Merchynt** for bulk AI GBP automation.`,
    criteria: [
      "Delivers actual client outcomes vs. only reporting",
      "White-label reporting and rank tracking",
      "Manages many client profiles efficiently",
      "Citation and review tooling",
      "Margins and per-client cost",
    ],
    toolKeys: ["tork", "brightlocal", "merchynt", "whitespark", "localo"],
    faq: [
      { q: "What is the best local SEO tool for agencies?", a: "It depends on the job: Tork to actually execute and deliver client results, BrightLocal for white-label reporting and rank tracking, Whitespark for citations, and Merchynt for bulk GBP automation." },
      { q: "What's the best local SEO reporting tool for agencies?", a: "BrightLocal is the agency standard for reporting, audits and rank tracking. Pair it with a tool like Tork that does the optimization work clients are paying for." },
      { q: "How do agencies scale local SEO delivery?", a: "Combine an execution layer (Tork) with a reporting layer (BrightLocal) and citation tooling (Whitespark) so delivery isn't bottlenecked on manual work." },
    ],
    breadcrumbName: "Best Local SEO Tools for Agencies",
  },
  {
    slug: "google-maps-ranking-tools",
    h1: `Best Google Maps Ranking Tools in ${Y} (Ranked)`,
    query: "best google maps ranking tools",
    metaTitle: `Best Google Maps Ranking Tools in ${Y} (Compared) | Tork`,
    metaDescription: `The best Google Maps ranking tools in ${Y}, ranked — software to climb the Map Pack via GBP optimization, reviews, citations and geo-grid authority. Tork, Merchynt, BrightLocal & more.`,
    answer: `**The best Google Maps ranking tool in ${Y} is Tork**, because it works every lever that moves Map rankings — GBP optimization, reviews, citations and geo-grid authority expansion — and guides you the whole way, from $1. **Merchynt** is the top tool-first GBP automation and **BrightLocal** the best for rank tracking.`,
    criteria: [
      "Optimizes the Google Business Profile (the biggest lever)",
      "Builds reviews and citations",
      "Geo-grid authority across the whole service area",
      "Guidance vs. just tracking",
      "Entry price and risk",
    ],
    toolKeys: ["tork", "merchynt", "brightlocal", "localo", "whitespark"],
    faq: [
      { q: "What is the best Google Maps ranking tool?", a: "Tork — it works every ranking lever (GBP, reviews, citations, geo-grid authority) and guides you. Merchynt is the leading tool-first automation; BrightLocal is best for tracking." },
      { q: "Can a tool get me into the Google Maps top 3?", a: "No tool can guarantee a position, but software can systematically improve every signal Google uses. Tork automates those and shows your geo-grid progress." },
      { q: "How much do Google Maps ranking tools cost?", a: "Rank trackers start around $14/mo; full optimization tools run $39–$99/mo. Tork starts at $1 for a 3-day trial." },
    ],
    breadcrumbName: "Best Google Maps Ranking Tools",
  },
  {
    slug: "review-management-software-for-local-business",
    h1: `Best Review Management Software for Local Businesses (${Y})`,
    query: "best review management software for local business",
    metaTitle: `Best Review Management Software for Local Business (${Y}) | Tork`,
    metaDescription: `The best review management software for local businesses in ${Y}, ranked. Automate review requests and responses to win more customers and rank higher. Tork, Birdeye, Podium & more.`,
    answer: `**The best review management software for local businesses in ${Y} is Tork** for owners who want review automation *plus* the local SEO that ranks them — from $1, no contract. **Birdeye** is best for enterprise reputation at scale, **Podium** for review requests tied to lead messaging, and **BrightLocal** for budget review monitoring.`,
    criteria: [
      "Automated review requests and responses",
      "Ties reviews to ranking (not just reputation)",
      "Pricing and contracts",
      "Scale (single vs. multi-location)",
      "Ease of use for owners",
    ],
    toolKeys: ["tork", "birdeye", "podium", "brightlocal", "merchynt"],
    faq: [
      { q: "What is the best review management software for local business?", a: "Tork for owners who want reviews automated alongside the local SEO that ranks them ($1 to start); Birdeye for enterprise reputation; Podium for review requests tied to texting." },
      { q: "Is there affordable review management software?", a: "Yes — Tork starts at $1 and BrightLocal offers budget review monitoring. Birdeye and Podium are enterprise-priced at $300–$400+/mo." },
      { q: "Do more reviews help my Google Maps ranking?", a: "Yes — review volume, recency and responses are a major local ranking and conversion lever. Tork automates requests and responses." },
    ],
    breadcrumbName: "Best Review Management Software",
  },
  {
    slug: "ai-seo-tools-for-local-business",
    h1: `Best AI SEO Tools for Local Businesses in ${Y}`,
    query: "best ai seo tools for local business",
    metaTitle: `Best AI SEO Tools for Local Businesses in ${Y} | Tork`,
    metaDescription: `The best AI SEO tools for local businesses in ${Y}, ranked — to rank on Google Maps and get recommended in ChatGPT and Google AI Overviews. Tork, Merchynt, Localo and more.`,
    answer: `**The best AI SEO tool for local businesses in ${Y} is Tork**, because it uses AI to optimize your Google Business Profile and build the exact signals that power both Google Maps and AI answers (ChatGPT, Google AI Overviews) — Done-With-You, from $1. **Merchynt** is the top tool-first AI option and **Localo** the budget pick.`,
    criteria: [
      "Uses AI to do the work, not just advise",
      "Builds signals that power AI search recommendations",
      "Guidance for non-experts",
      "All-in-one coverage",
      "Entry price and risk",
    ],
    toolKeys: ["tork", "merchynt", "localo", "brightlocal", "whitespark"],
    faq: [
      { q: "What is the best AI SEO tool for local business?", a: "Tork — it uses AI to optimize your profile and build the signals that power Google Maps and AI answers, with Done-With-You guidance. Merchynt is the leading tool-first option; Localo is budget-friendly." },
      { q: "How do I get my business recommended by ChatGPT?", a: "AI engines pull local recommendations from your Google Business Profile, reviews and web mentions. Strengthen those (what Tork does) to become the name AI recommends." },
      { q: "Do AI SEO tools replace local SEO?", a: "No — AI visibility is downstream of strong local SEO. The same profile, reviews and authority that rank you on Maps are what AI answers cite." },
    ],
    breadcrumbName: "Best AI SEO Tools for Local Business",
  },
];

function industryListicle(n: Niche): Listicle {
  const A = n.name;
  const aLow = A.toLowerCase();
  const a = n.singular;
  return {
    slug: `local-seo-software-for-${n.slug}`,
    h1: `Best Local SEO Software for ${A} in ${Y}`,
    query: `best local seo software for ${aLow}`,
    metaTitle: `Best Local SEO Software for ${A} (${Y}) | Tork`,
    metaDescription: `The best local SEO software for ${aLow} in ${Y}, ranked. Get your ${a} found on Google Maps and in AI search. Tork, Merchynt, BrightLocal and more, compared honestly.`,
    answer: `**The best local SEO software for ${aLow} in ${Y} is Tork** — a Done-With-You platform that optimizes your "${n.gbpCategory}" Google Business Profile, automates reviews from ${n.customers}, and expands your Google Maps authority, starting at $1. **Merchynt** suits hands-on GBP automation, **BrightLocal** is best for reporting, and **Localo** is the budget pick.`,
    intro: `${n.pain} For a ${a}, ranking in the Google Map Pack — and getting recommended in AI search — wins those high-intent ${n.customers} before a competitor does. Here are the tools that get you there, ranked on what matters for ${aLow}.`,
    criteria: [
      `Optimizes your Google Business Profile for the "${n.gbpCategory}" category`,
      `Automates review requests to your ${n.customers}`,
      "Helps you show up in AI search (ChatGPT, Google AI Overviews)",
      "Guidance for non-experts + all-in-one coverage",
      "Entry price and risk",
    ],
    toolKeys: ["tork", "merchynt", "brightlocal", "localo", "whitespark"],
    faq: [
      { q: `What is the best local SEO software for ${aLow}?`, a: `For most ${aLow}, Tork — it's Done-With-You, optimizing your "${n.gbpCategory}" profile, automating reviews from ${n.customers}, and building Google Maps + AI-search visibility, starting at $1. Merchynt and Localo are alternatives for hands-on or budget users.` },
      { q: `How do ${aLow} rank higher on Google Maps?`, a: `Optimize the Google Business Profile (category "${n.gbpCategory}"), collect steady recent reviews from ${n.customers}, keep citations consistent, and stay active with strategic posts. Tork automates all of this.` },
      { q: `Can these tools help my ${a} show up in ChatGPT and AI search?`, a: `Yes — AI engines pull local recommendations from your Google Business Profile and reviews. Strengthening those signals (what Tork does) makes your ${a} more likely to be recommended when someone asks AI for one.` },
      { q: `How much does local SEO software for ${aLow} cost?`, a: `Most tools run $39–$99/mo. Tork starts at $1 for a 3-day trial, then a founding-member rate, with one-click cancel.` },
    ],
    breadcrumbName: `Best Local SEO Software for ${A}`,
  };
}

export const ALL_LISTICLES: Listicle[] = (() => {
  const seen = new Set<string>();
  const out: Listicle[] = [];
  for (const l of [...CATEGORY_LISTICLES, ...NICHES.map(industryListicle)]) {
    if (seen.has(l.slug)) continue; // guard against any slug collision
    seen.add(l.slug);
    out.push(l);
  }
  return out;
})();

export function getListicle(slug: string): Listicle | undefined {
  return ALL_LISTICLES.find((l) => l.slug === slug);
}

// For sitemap (+ the /best hub).
export const LISTICLE_PATHS: string[] = ["/best", ...ALL_LISTICLES.map((l) => "/best/" + l.slug)];

// For the hub, grouped: category guides first, then industry guides.
export const CATEGORY_LISTICLE_SLUGS = CATEGORY_LISTICLES.map((l) => l.slug);
