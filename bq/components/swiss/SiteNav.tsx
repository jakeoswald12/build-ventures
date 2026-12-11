"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BqMark } from "@/bq/components/brand/BqMark";
import s from "./chrome.module.css";

const LINKS = [
  ["/bq", "Overview"],
  ["/bq/data", "BQ Data"],
  ["/bq/data/directory", "Directory", "hideSm"],
] as const;

/** The Builder's Quotient's strip under BUILD's top bar: the Q, then its own pages. */
function SiteNav() {
  const path = usePathname() ?? "";
  return (
    <nav className={s.strip} aria-label="Builder's Quotient">
      <div className={s.stripIn}>
        <Link href="/bq" className={s.brand} aria-label="Builder's Quotient">
          <BqMark />
          <span>Builder&apos;s Quotient</span>
        </Link>
        <div className={s.links}>
          {LINKS.map(([href, label, cls]) => (
            <Link
              key={href}
              href={href}
              className={cls ? s[cls] : undefined}
              aria-current={path === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

export { SiteNav };
