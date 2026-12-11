// Sentry for the Builder's Quotient only. The BQ tool reported to ACU's Sentry project
// before it moved here; the rest of the BUILD site is left out.
import type { ErrorEvent } from "@sentry/nextjs";

export const BQ_SENTRY_DSN =
  "https://acb0b5cf350df115831297607967468f@o4511021011173376.ingest.us.sentry.io/4511021012025344";

/** Keep only events from /bq pages and /api/bq routes. */
export function onlyBq(event: ErrorEvent): ErrorEvent | null {
  const url = event.request?.url ?? "";
  const tx = event.transaction ?? "";
  return /\/(api\/)?bq(\/|$|\?)/.test(url) || /\/(api\/)?bq(\/|$)/.test(tx) ? event : null;
}
