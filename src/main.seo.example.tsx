/* REFERENCE ONLY — shows the 4 edits to merge into the app's EXISTING src/main.tsx (or index.tsx).
 * Do not blindly overwrite the real entry; apply these changes to it:
 *   1. wrap the app in <HelmetProvider> (for react-helmet-async / per-route <head>)
 *   2. hydrate instead of render when react-snap has pre-rendered into #root
 *   3. render <SiteSchema/> once so the brand entity schema is on every page
 *   4. (routes are registered inside <App/> — see TorkRoutes.tsx)
 */
import React from "react";
import { hydrateRoot, createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter } from "react-router-dom";
import App from "./App";                       // the app's existing root component
import SiteSchema from "./seo/components/tork/SiteSchema";
import "./seo/styles/tork-seo.css";            // SEO-page styles (themable via CSS vars at the top)

const root = document.getElementById("root")!;

const tree = (
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <SiteSchema />
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);

// react-snap pre-renders the DOM into #root at build time; hydrate that to avoid a flash / double-render.
if (root.hasChildNodes()) {
  hydrateRoot(root, tree);
} else {
  createRoot(root).render(tree);
}

/* Inside src/App.tsx, register the Tork routes alongside the app's own:
 *
 *   import { torkRouteElements } from "./seo/TorkRoutes";
 *   // ...
 *   <Routes>
 *     <Route path="/" element={<Home />} />   // your existing homepage (render <HomeSeo/> inside it)
 *     {/* ...your other app routes... *\/}
 *     {torkRouteElements}
 *   </Routes>
 */
