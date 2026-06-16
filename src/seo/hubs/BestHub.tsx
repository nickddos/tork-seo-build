/* /best — best-of listicle hub (ported from app/best/page.tsx to Vite + React Router). */
import { Link } from "react-router-dom";
import SeoHead from "../SeoHead";
import { ALL_LISTICLES, CATEGORY_LISTICLE_SLUGS } from "../lib/tork/listicles";
import { TRIAL_HREF, TRIAL_LABEL, TRUST_ITEMS } from "../lib/tork/cta";

export default function BestHub() {
  const categorySet = new Set(CATEGORY_LISTICLE_SLUGS);
  const category = ALL_LISTICLES.filter((l) => categorySet.has(l.slug));
  const industry = ALL_LISTICLES.filter((l) => !categorySet.has(l.slug));
  return (
    <main className="tork-page">
      <SeoHead
        title="Best Local SEO Software — Buyer's Guides & Rankings | Tork"
        description="Independent best-of rankings for local SEO software — by category and by industry. See which tools rank you on Google Maps and in AI search, and why."
        path="/best"
      />
      <header className="tork-hero">
        <h1 className="tork-h1">Best Local SEO Software — Rankings &amp; Buyer's Guides</h1>
        <p className="tork-subhead">
          Independent, honestly-ranked roundups of the best local SEO software — by category and by
          industry. Each guide compares real tools on what actually moves Google Maps and AI-search visibility.
        </p>
        <div className="tork-cta-row"><a href={TRIAL_HREF} className="tork-btn">{TRIAL_LABEL}</a></div>
      </header>

      <div className="tork-trustbar">
        {TRUST_ITEMS.map((t, i) => <span key={i} className="tork-trustbar-item">{t}</span>)}
      </div>

      <section className="tork-section">
        <h2 className="tork-h2">By category</h2>
        <div className="tork-cardgrid">
          {category.map((l) => (
            <Link key={l.slug} to={"/best/" + l.slug} className="tork-card">
              <span className="tork-card-title">{l.breadcrumbName}</span>
              <span className="tork-card-blurb">Ranked &amp; compared for {l.query.replace(/^best /, "")} →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="tork-section">
        <h2 className="tork-h2">By industry</h2>
        <div className="tork-cardgrid">
          {industry.map((l) => (
            <Link key={l.slug} to={"/best/" + l.slug} className="tork-card">
              <span className="tork-card-title">{l.breadcrumbName}</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
