/* /for/:niche — one page per industry (ported from app/for/[niche]/page.tsx). */
import { useParams, Navigate } from "react-router-dom";
import { TorkSeoPage } from "../components/tork/TorkBlocks";
import { NICHES } from "../lib/tork/niches";
import { buildNichePage } from "../lib/tork/nicheTemplate";

export default function NicheRoute() {
  const { niche } = useParams<{ niche: string }>();
  const n = NICHES.find((x) => x.slug === niche);
  if (!n) return <Navigate to="/for" replace />;
  return <TorkSeoPage page={buildNichePage(n)} />;
}
