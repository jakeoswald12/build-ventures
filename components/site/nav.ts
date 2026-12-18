import { isHidden } from "@/lib/site/hidden";

/** Main navigation, shared by the header (client) and footer (server). `n` is the little superscript count. */
const ALL_NAV: { href: string; label: string; n?: string }[] = [
  { href: "/builder-scholars", label: "Builder Scholars", n: "100" },
  { href: "/pitch", label: "Pitch Competition" },
  { href: "/bq", label: "Builder's Quotient" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/team", label: "Team" },
  { href: "/thesis", label: "Thesis" },
  { href: "/contact", label: "Contact" },
];

/** What the menu and footer show: hidden pages (lib/site/hidden.ts) are left out. */
export const NAV = ALL_NAV.filter((n) => !isHidden(n.href));
