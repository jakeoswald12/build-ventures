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
    <Link href="/" aria-label="BUILD Ventures home" className={styles.wordmark}>
      BUILD
    </Link>
  );
}

export function SiteHeader() {
  const path = usePathname();

  // Readouts carry their own header.
  if (path?.startsWith("/readouts")) return null;

  return (
    <>
      <Wordmark />
      <FullscreenSwitch />
      <ThemeSwitch />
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
