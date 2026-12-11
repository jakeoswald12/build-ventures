import { Reveal } from "@/components/bv/Reveal";
import { SiteNav } from "@/bq/components/swiss/SiteNav";
import { SiteFooter } from "@/bq/components/swiss/SiteFooter";

/** BQ Data and the BQ policy pages: BUILD's header above, the BQ strip, then BUILD's footer. */
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Reveal />
      <SiteNav />
      <div id="main-content">{children}</div>
      <SiteFooter />
    </>
  );
}
