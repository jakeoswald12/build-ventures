"use server";

import { redirect } from "next/navigation";
import { readSessionCookie } from "@/bq/lib/assessment/session-cookie";
import { createServiceClient } from "@/bq/lib/supabase/server";

/**
 * Marks the pre-exam briefing as completed and redirects to step 1.
 * Called when user clicks Continue or Skip on the briefing page.
 */
export async function completeBriefing() {
  const sessionId = await readSessionCookie();
  if (!sessionId) redirect("/bq/assess/setup");

  const supabase = createServiceClient();
  await supabase
    .from("assessment_sessions")
    .update({ briefing_completed_at: new Date().toISOString() })
    .eq("id", sessionId);

  redirect("/bq/assess/1");
}
