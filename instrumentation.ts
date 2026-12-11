import * as Sentry from "@sentry/nextjs";
import { BQ_SENTRY_DSN, onlyBq } from "@/bq/sentry/shared";

/** Server and edge error reporting, for the Builder's Quotient routes only (see bq/sentry). */
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs" || process.env.NEXT_RUNTIME === "edge") {
    Sentry.init({ dsn: BQ_SENTRY_DSN, tracesSampleRate: 0, beforeSend: onlyBq });
  }
}

export const onRequestError: typeof Sentry.captureRequestError = (error, request, context) => {
  if (/^\/(api\/)?bq(\/|$|\?)/.test(request.path)) return Sentry.captureRequestError(error, request, context);
};
