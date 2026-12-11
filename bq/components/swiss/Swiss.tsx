import Link from "next/link";
import { PageHero, Section as BuildSection } from "@/components/bv/Section";
import bv from "@/components/bv/bv.module.css";
import { cn } from "@/bq/lib/utils";

/**
 * The Builder's Quotient's page primitives, now drawn with BUILD's own: the
 * giant page title, numbered sections under a ruled label line, and the carbon
 * closing band with a menu-style link to the exam.
 */

function Wrap({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("px-[var(--pad)]", className)}>{children}</div>;
}

function PageHeader({
  title,
  lede,
  children,
}: {
  /** No longer shown: BUILD dropped eyebrows site-wide. Kept so callers compile. */
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <PageHero title={title} lede={lede}>
      {children}
    </PageHero>
  );
}

function Section({
  n,
  label,
  title,
  lede,
  id,
  children,
}: {
  n?: string;
  label: string;
  title?: React.ReactNode;
  lede?: React.ReactNode;
  id?: string;
  children?: React.ReactNode;
}) {
  return (
    <BuildSection id={id} n={n} label={label} title={title} lede={lede}>
      {children}
    </BuildSection>
  );
}

function EndCta({
  title,
  body,
  cta = "Take the Builder's Quotient",
  href = "/bq/assess/overview",
}: {
  title: React.ReactNode;
  body?: React.ReactNode;
  cta?: string;
  href?: string;
}) {
  return (
    <BuildSection label="Your turn" tone="ink" title={title}>
      <div className={bv.split}>
        {body ? <p className={bv.callout}>{body}</p> : <span />}
        <div className={bv.linkStack}>
          <Link className={bv.bigLink} href={href}>
            {cta} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </BuildSection>
  );
}

export { Wrap, PageHeader, Section, EndCta };
