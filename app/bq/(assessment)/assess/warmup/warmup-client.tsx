"use client";

import { MediaStreamProvider } from "@/bq/lib/assessment/media-stream-context";
import { WarmupExperience } from "@/bq/components/assessment/WarmupExperience";

export function WarmupClient() {
  return (
    <MediaStreamProvider>
      <WarmupExperience />
    </MediaStreamProvider>
  );
}
