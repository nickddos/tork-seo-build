/* Homepage SEO for "/" — the fix that lets tork.digitaldomination.ai rank for the brand "Tork".
 *
 * TODAY the served homepage HTML contains the word "Tork" ZERO times and its <title> is
 * "Digital Domination - Local SEO Management Platform". You cannot rank for a brand term that
 * isn't on the page. This component puts "Tork" into the <title>, an <h1>, and crawlable body copy.
 *
 * HOW TO USE (in the app's existing Home/Landing component):
 *   1. Render <HomeSeo /> high in the homepage tree (it injects the <head> tags + a brand section).
 *   2. Make sure the homepage's MAIN visible <h1> contains the word "Tork" (edit your hero H1 to
 *      e.g. "Tork: AI Local SEO Software to Dominate Google Maps"). If your hero already has an H1,
 *      keep ONE h1 — set HomeSeo's `renderHeading={false}` so there's no duplicate.
 *   3. Ensure <SiteSchema /> renders globally (see main.seo.example.tsx) so the brand entity schema
 *      is present on the homepage too.
 */
import SeoHead from "./SeoHead";
import { TRIAL_HREF, TRIAL_LABEL, RISK_REVERSAL, TRUST_ITEMS } from "./lib/tork/cta";

const HOME_TITLE = "Tork — AI Local SEO Software That Ranks You on Google Maps | Digital Domination";
const HOME_DESC =
  "Tork is the Done-With-You AI local SEO platform by Digital Domination. Rank higher on Google Maps, optimize your Google Business Profile, automate posts, and manage reviews. Start a $1 trial.";

export default function HomeSeo({ renderHeading = true }: { renderHeading?: boolean }) {
  return (
    <>
      <SeoHead title={HOME_TITLE} description={HOME_DESC} path="/" />

      {/* Crawlable brand copy — place below your hero. Restyle to match your homepage. */}
      <section className="tork-page" aria-labelledby="what-is-tork">
        {renderHeading && (
          <h1 className="tork-h1">Tork: AI Local SEO Software to Dominate Google Maps</h1>
        )}
        <aside className="tork-answerbox">
          <p className="tork-p">
            <strong>Tork</strong> is an AI-powered local SEO platform built by Digital Domination that
            helps local businesses rank higher on Google Maps and in the local pack. Tork optimizes your
            Google Business Profile, automates Google posts, tracks your map rankings, and manages your
            online reviews — the same system behind a $10K/mo Google Maps domination service, now
            self-serve from a $1 trial.
          </p>
        </aside>

        <div className="tork-trustbar">
          {TRUST_ITEMS.map((t, i) => <span key={i} className="tork-trustbar-item">{t}</span>)}
        </div>

        <section className="tork-section">
          <h2 id="what-is-tork" className="tork-h2">What is Tork?</h2>
          <p className="tork-p">
            Tork is Done-With-You local SEO software: it tells you exactly what to do and does the heavy
            lifting for you. Where most tools just report problems, Tork optimizes your Google Business
            Profile, publishes signature GBP posts, runs review automation, and expands your Google Maps
            authority across your whole metro — so you show up when nearby customers search, and get
            recommended in AI search like ChatGPT and Google AI Overviews.
          </p>
          <div className="tork-cta-row">
            <a href={TRIAL_HREF} className="tork-btn">{TRIAL_LABEL}</a>
          </div>
          <p className="tork-risk">{RISK_REVERSAL}</p>
        </section>
      </section>
    </>
  );
}
