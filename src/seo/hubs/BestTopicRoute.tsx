/* /best/:topic — one ranked listicle per topic (ported from app/best/[topic]/page.tsx). */
import { useParams, Navigate } from "react-router-dom";
import { TorkSeoPage } from "../components/tork/TorkBlocks";
import { getListicle } from "../lib/tork/listicles";
import { buildListiclePage } from "../lib/tork/listicleTemplate";

export default function BestTopicRoute() {
  const { topic } = useParams<{ topic: string }>();
  const l = topic ? getListicle(topic) : undefined;
  if (!l) return <Navigate to="/best" replace />;
  return <TorkSeoPage page={buildListiclePage(l)} />;
}
