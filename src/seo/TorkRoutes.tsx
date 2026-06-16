/* Tork SEO — route registry. Wire these into the app's existing React Router.
 *
 * If the app uses <Routes> JSX:
 *     import { torkRouteElements } from "@/seo/TorkRoutes";
 *     <Routes>
 *       {/* ...the app's own routes... *\/}
 *       {torkRouteElements}
 *     </Routes>
 *
 * If the app uses createBrowserRouter / useRoutes:
 *     import { torkRouteObjects } from "@/seo/TorkRoutes";
 *     createBrowserRouter([ ...appRoutes, ...torkRouteObjects ]);
 *
 * NOTE: none of these paths is "/", so they never collide with the app's existing homepage.
 * For the homepage SEO, see HomeSeo.tsx.
 */
import React from "react";
import { Route } from "react-router-dom";
import type { RouteObject } from "react-router-dom";
import { TorkSeoPage } from "./components/tork/TorkBlocks";
import { TORK_PAGES } from "./lib/tork/pages";
import ForHub from "./hubs/ForHub";
import BestHub from "./hubs/BestHub";
import NicheRoute from "./hubs/NicheRoute";
import BestTopicRoute from "./hubs/BestTopicRoute";

// The 13 core pages (pillars + alternatives hub + 7 alternatives + pricing + reviews).
const coreRoutes: RouteObject[] = TORK_PAGES.map((p) => ({
  path: p.slug,
  element: <TorkSeoPage page={p} />,
}));

export const torkRouteObjects: RouteObject[] = [
  ...coreRoutes,
  { path: "/for", element: <ForHub /> },
  { path: "/for/:niche", element: <NicheRoute /> },
  { path: "/best", element: <BestHub /> },
  { path: "/best/:topic", element: <BestTopicRoute /> },
];

export const torkRouteElements = torkRouteObjects.map((r) => (
  <Route key={r.path} path={r.path} element={r.element} />
));
