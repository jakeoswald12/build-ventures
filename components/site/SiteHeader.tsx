"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SiteMenu } from "./SiteMenu";
import { FullscreenSwitch, ThemeSwitch } from "./HeaderSwitches";
import styles from "./site.module.css";

/**
 * The wordmark: BUILD in Zuume Edge Bold Italic, centred at the top of every
 * page. Like the Nite Riot mark it is drawn in white on a difference blend, so
 * it is always the negative of what scrolls beneath it: black on bone, white
 * on carbon, an inverted print over a photograph.
 */
function Wordmark() {
  return (
    <Link href="/" aria-label="Build Ventures home" className={styles.wordmark}>
      BUILD
    </Link>
  );
}

export function SiteHeader() {
  const path = usePathname();

  // Readouts carry their own header; the BQ exam, its results and its review tool run full screen.
  if (path?.startsWith("/readouts") || path?.startsWith("/desk-")) return null;
  if (/^\/bq\/(assess|results|review)(\/|$)/.test(path ?? "")) return null;
  const bq = path === "/bq" || path?.startsWith("/bq/");

  return (
    <>
      <Wordmark />
      <FullscreenSwitch />
      <ThemeSwitch />
      {bq ? (
        <Link className={styles.barCta} href="/bq/assess/overview">
          Take the BQ
        </Link>
      ) : null}
      {path === '/builder-scholars' ? (
        <a className={styles.barCta} href="#nominate">
          {/* On phones the label is just "Nominate", so it clears the wordmark. The button is a flex box, which would drop a plain leading space. */}
          Nominate<span className={styles.barCtaMore}>&nbsp;students</span>
        </a>
      ) : null}
      {path === '/pitch' ? (
        <a className={styles.barCta} href="#guide">
          How to win
        </a>
      ) : null}
      <header className={styles.bar}>
        <div className={styles.barLeft} />
        <SiteMenu />
      </header>
    </>
  );
}
