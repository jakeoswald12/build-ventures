"use client";

import { useCallback, useSyncExternalStore } from "react";
import { OrbGuide } from "@/bq/components/assessment/OrbGuide";
import { CI_TRANSITION_SCRIPT } from "@/bq/lib/assessment/orb-scripts";
import * as analytics from "@/bq/lib/analytics/events";

const SESSION_STORAGE_KEY = "ci_briefing_seen";

function getSnapshot() {
  return sessionStorage.getItem(SESSION_STORAGE_KEY) === "true";
}

function getServerSnapshot() {
  return false;
}

function subscribe(callback: () => void) {
  // sessionStorage doesn't fire events in the same tab,
  // but we trigger re-renders via the forceUpdate pattern below
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

export function StepWithCiBriefing({
  sessionId,
  children,
}: {
  sessionId: string;
  children: React.ReactNode;
}) {
  const briefingSeen = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const finishBriefing = useCallback((skipped: boolean) => {
    if (skipped) analytics.briefingSkipped(sessionId, "ci_transition");
    else analytics.briefingCompleted(sessionId, "ci_transition");
    sessionStorage.setItem(SESSION_STORAGE_KEY, "true");
    // Force re-render by dispatching a storage event
    window.dispatchEvent(new StorageEvent("storage", { key: SESSION_STORAGE_KEY }));
  }, [sessionId]);

  if (!briefingSeen) {
    return (
      <OrbGuide
        script={CI_TRANSITION_SCRIPT}
        onContinue={() => finishBriefing(false)}
        onSkip={() => finishBriefing(true)}
      />
    );
  }

  return <>{children}</>;
}
