import { BqLanding } from "@/bq/components/marketing/BqLanding";
import { getProfiledEntrepreneurCount } from "@/bq/lib/queries/entrepreneurs";

// The founder count is read from the corpus, refreshed hourly.
export const revalidate = 3600;

/** Fallback if the count query fails: the profiled corpus as of 2026-11-02. */
const FOUNDER_COUNT_FALLBACK = 248;

export const metadata = { title: { absolute: "Builder's Quotient — BUILD" } };

export default async function BqPage() {
  const founderCount = (await getProfiledEntrepreneurCount()) ?? FOUNDER_COUNT_FALLBACK;
  return <BqLanding founderCount={founderCount} />;
}
