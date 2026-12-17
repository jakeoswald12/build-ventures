"use client";

import type { NarrativeMatch } from "@/bq/lib/schemas/results";
import { MatchSlide } from "@/bq/components/results/NarrativeMatchCard";

interface ReasoningMatchSlideProps {
  data: NarrativeMatch | null;
}

// The reasoning match carries the slide's one vermilion highlight.
const ACCENT = "#ff4f12";

export function ReasoningMatchSlide({ data }: ReasoningMatchSlideProps) {
  return (
    <MatchSlide
      data={data}
      accentColor={ACCENT}
      label="Reasoning Match"
      domainLabel="Reasoning Style"
      primaryHeading="Closest match for these answers"
      runnerUpHeading="Other matches"
      emptyHeading="No reasoning match available"
      emptyBody={<>This profile doesn&rsquo;t include a founder comparison.</>}
    />
  );
}
