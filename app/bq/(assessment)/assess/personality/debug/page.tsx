import { redirect } from "next/navigation";
import { readSessionCookie } from "@/bq/lib/assessment/session-cookie";
import { getSessionById } from "@/bq/lib/queries/session";
import { getPersonalityScores } from "@/bq/lib/queries/personality";
import { DebugContent } from "./debug-content";

export const metadata = {
  title: "Personality Debug — Builders Quotient",
};

export default async function PersonalityDebugPage() {
  if (process.env.NODE_ENV !== "development") {
    redirect("/bq");
  }

  const sessionId = await readSessionCookie();
  if (!sessionId) {
    redirect("/bq/assess/setup");
  }

  const session = await getSessionById(sessionId);
  if (!session) {
    redirect("/bq/assess/setup");
  }

  if (!session.personality_completed_at) {
    redirect("/bq/assess/personality");
  }

  const scores = await getPersonalityScores(sessionId);
  if (!scores) {
    redirect("/bq/assess/personality");
  }

  return (
    <DebugContent
      sessionId={sessionId}
      facetScores={scores.facetScores}
      summary={scores.summary}
      completedAt={scores.completedAt}
    />
  );
}
