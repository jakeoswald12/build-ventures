import { redirect } from "next/navigation";
import { readSessionCookie } from "@/bq/lib/assessment/session-cookie";
import { getSessionById } from "@/bq/lib/queries/session";
import { getPersonalityProgress } from "@/bq/lib/queries/personality";
import { createServiceClient } from "@/bq/lib/supabase/server";
import { PersonalityClient } from "./personality-client";
import { PERSONALITY_QUIZ_ENABLED } from "@/bq/lib/constants";

export const metadata = {
  title: "Personality Profile \u2014 Builders Quotient",
};

export default async function PersonalityPage() {
  // Archived: nobody is sent here any more, and a stale link lands on the wrap-up page.
  if (!PERSONALITY_QUIZ_ENABLED) {
    redirect("/bq/assess/thank-you");
  }

  // 1. Validate session cookie
  const sessionId = await readSessionCookie();
  if (!sessionId) {
    redirect("/bq/assess/setup");
  }

  // 2. Verify session exists and intelligence is completed
  const session = await getSessionById(sessionId);
  if (!session || (session.status !== "completed" && session.status !== "scored")) {
    redirect("/bq/assess/setup");
  }

  // 3. Check applicant has email captured
  const supabase = createServiceClient();
  const { data: applicant } = await supabase
    .from("applicants")
    .select("email")
    .eq("id", session.applicant_id)
    .single();

  if (!applicant?.email) {
    redirect("/bq/assess/complete");
  }

  // 4. Check if personality already completed
  if (session.personality_completed_at) {
    redirect("/bq/assess/personality/complete");
  }

  // 5. Load existing progress for resume
  const existingResponses = await getPersonalityProgress(sessionId);

  return (
    <PersonalityClient
      sessionId={sessionId}
      existingResponses={existingResponses}
    />
  );
}
