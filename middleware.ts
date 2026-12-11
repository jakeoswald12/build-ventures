import { NextResponse } from "next/server";

/**
 * Security headers for the Builder's Quotient (carried over from bq.austinchristianu.org).
 * The assessment records webcam video, so /bq gets a strict CSP and camera/microphone
 * permission for this origin only. The rest of the site is untouched.
 */
export function middleware() {
  const response = NextResponse.next();
  // .trim(): Vercel env vars can carry a trailing newline, which makes the header invalid.
  const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").trim();

  const csp = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""} https://*.i.posthog.com`,
    // BUILD's display face (Zuume Edge) comes from Adobe Fonts.
    "style-src 'self' 'unsafe-inline' https://use.typekit.net https://p.typekit.net",
    `connect-src 'self' ${supabaseUrl} https://*.supabase.co https://*.ingest.us.sentry.io https://*.i.posthog.com https://p.typekit.net`,
    "img-src 'self' data: blob: https://p.typekit.net",
    "font-src 'self' https://use.typekit.net",
    `media-src 'self' blob: ${supabaseUrl}`,
    "worker-src 'self' blob:",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join("; ");

  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(self), microphone=(self), geolocation=()");
  if (process.env.NODE_ENV === "production") {
    response.headers.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
  }
  return response;
}

export const config = {
  matcher: ["/bq", "/bq/:path*", "/api/bq/:path*"],
};
