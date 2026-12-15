import type { Metadata } from "next";
import "@/bq/bq.css";
import { GlobalDevToolbar } from "@/bq/components/dev/GlobalDevToolbar";
import { PostHogProvider } from "@/bq/lib/analytics/posthog";

const DESCRIPTION =
  "Talk through four business decisions on camera and compare your reasoning with founders in BQ Data.";

export const metadata: Metadata = {
  title: { default: "Builder's Quotient", template: "%s — Builder's Quotient" },
  description: DESCRIPTION,
  openGraph: {
    title: "Builder's Quotient — Build Ventures",
    description: DESCRIPTION,
    siteName: "Build Ventures",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Builder's Quotient — Build Ventures", description: DESCRIPTION },
};

/** Every /bq page: BQ's styles (BUILD palette, scoped Tailwind) and its analytics. */
export default function BqLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bq">
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>
      <PostHogProvider>{children}</PostHogProvider>
      {process.env.NODE_ENV === "development" && <GlobalDevToolbar />}
    </div>
  );
}
