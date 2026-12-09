"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SiteMenu } from "./SiteMenu";
import styles from "./site.module.css";

/* Georgetown, Texas: local time, ticking once a second (the minute changes in place). */
const fmt = new Intl.DateTimeFormat("en-US", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "America/Chicago",
});
const subscribe = (cb: () => void) => {
  const t = window.setInterval(cb, 1000);
  return () => window.clearInterval(t);
};
const useClock = () =>
  useSyncExternalStore(
    subscribe,
    () => fmt.format(new Date()),
    () => "",
  );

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
  const time = useClock();
  const path = usePathname();

  // Readouts carry their own header.
  if (path?.startsWith("/readouts")) return null;

  return (
    <>
      <Wordmark />
      <header className={styles.bar}>
        <div className={styles.barLeft}>
          <span>Georgetown, TX</span>
          <span className={styles.sep}>{"//"}</span>
          <span className={styles.clock}>
            <i className={styles.dot} />
            {time || "--:--"}
          </span>
          <span className={styles.coords}>30.63°N 97.68°W</span>
        </div>
        <SiteMenu />
      </header>
    </>
  );
}
