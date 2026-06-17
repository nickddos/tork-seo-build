/* /for — industry hub (ported from app/for/page.tsx to Vite + React Router). */
import { Link } from "react-router-dom";
import SeoHead from "../SeoHead";
import { NICHES } from "../lib/tork/niches";
import { TRIAL_HREF, TRIAL_LABEL, TRUST_ITEMS } from "../lib/tork/cta";

// Group niches by category, preserving first-seen order.
function grouped() {
  const order: string[] = [];
  const map: Record<string, typeof NICHES> = {};
  for (const n of NICHES) {
    if (!map[n.category]) { map[n.category] = []; order.push(n.category); }
    map[n.category].push(n);
  }
  return order.map((cat) => ({ cat, items: map[cat] }));
}

export default function ForHub() {
  const groups = grouped();
  return (
    <main className="tork-page">
      <SeoHead
        title="Local SEO Software by Industry — Tork for Your Business"
        description="AI local SEO software tailored to your industry. Get found on Google Maps and in AI search (ChatGPT, Google AI Overviews) — for lawyers, dentists, doctors, contractors, salons, and 100+ more. Start for $1."
        path="/for"
      />
      <header className="tork-hero">
        <h1 className="tork-h1">Tork — Local SEO Software for Your Industry</h1>
        <p className="tork-subhead">
          Tork is Done-With-You AI local SEO tuned to how your specific business gets chosen — on Google
          Maps and in AI search like ChatGPT and Google AI Overviews. Pick your industry below. It's the
          system that's helped 5,000+ businesses rank.
        </p>
        <div className="tork-cta-row"><a href={TRIAL_HREF} className="tork-btn">{TRIAL_LABEL}</a></div>
      </header>

      <div className="tork-trustbar">
        {TRUST_ITEMS.map((t, i) => <span key={i} className="tork-trustbar-item">{t}</span>)}
      </div>

      {groups.map((g) => (
        <section key={g.cat} className="tork-section">
          <h2 className="tork-h2">{g.cat}</h2>
          <div className="tork-cardgrid">
            {g.items.map((n) => (
              <Link key={n.slug} to={"/for/" + n.slug} className="tork-card">
                <span className="tork-card-title">{n.name}</span>
                <span className="tork-card-blurb">Get your {n.singular} found on Maps &amp; AI search →</span>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <section className="tork-ctaband">
        <h2 className="tork-h2">Don't see your industry?</h2>
        <p className="tork-p">Tork works for any local business. Start your $1 trial and we'll tailor it to you.</p>
        <a href={TRIAL_HREF} className="tork-btn">{TRIAL_LABEL}</a>
      </section>
    </main>
  );
}
