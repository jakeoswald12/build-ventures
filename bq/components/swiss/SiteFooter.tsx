import Link from "next/link";
import { BqMark } from "@/bq/components/brand/BqMark";
import { SiteFooter as BuildFooter } from "@/components/site/SiteFooter";
import s from "./chrome.module.css";

const LEGAL = [
  ["/bq/privacy", "Privacy"],
  ["/bq/biometric-policy", "Biometric Policy"],
  ["/bq/terms", "Terms"],
  ["/bq/contact", "Contact"],
] as const;

/** The Builder's Quotient's policy links, in a strip under BUILD's footer. */
function BqLegal() {
  return (
      <div className={`${s.legal} keep-dark`}>
        <Link href="/bq" className={s.legalBrand}>
          <BqMark />
          Builder&apos;s Quotient
        </Link>
        <nav aria-label="Builder's Quotient policies">
          <ul>
            {LEGAL.map(([href, label]) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
  );
}

/** BUILD's footer, with the Builder's Quotient's legal pages under it. */
function SiteFooter() {
  return (
    <>
      <BuildFooter />
      <BqLegal />
    </>
  );
}

export { SiteFooter, BqLegal };
