import * as Sentry from "@sentry/nextjs";
import { BQ_SENTRY_DSN } from "@/bq/sentry/shared";

// Browser error reporting and session replays, only when the visit starts on a Builder's Quotient page.
if (typeof window !== "undefined" && window.location.pathname.startsWith("/bq")) {
  Sentry.init({
    dsn: BQ_SENTRY_DSN,
    integrations: [Sentry.replayIntegration()],
    tracesSampleRate: 1,
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,
    sendDefaultPii: true,
  });
}

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
