"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SiteMenu } from "./SiteMenu";
import styles from "./site.module.css";

/* The reader's own local time, ticking once a second (the minute changes in place). */
const fmt = new Intl.DateTimeFormat("en-US", {
  hour: "2-digit",
  minute: "2-digit",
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

/** The reader's local temperature, from /api/weather (blank until it arrives, or if it can't). */
function useTemp() {
  const [temp, setTemp] = useState("");
  useEffect(() => {
    let on = true;
    fetch("/api/weather")
      .then((r) => r.json())
      .then((j: { temp: number | null; unit?: string }) => {
        if (on && typeof j.temp === "number") setTemp(`${j.temp}°${j.unit ?? "F"}`);
      })
      .catch(() => {});
    return () => {
      on = false;
    };
  }, []);
  return temp;
}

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
  const temp = useTemp();
  const path = usePathname();

  // Readouts carry their own header.
  if (path?.startsWith("/readouts")) return null;

  return (
    <>
      <Wordmark />
      <header className={styles.bar}>
        <div className={styles.barLeft}>
          <span className={styles.clock}>
            <i className={styles.dot} />
            {time || "--:--"}
          </span>
          {temp ? <span className={styles.coords}>{temp}</span> : null}
        </div>
        <SiteMenu />
      </header>
    </>
  );
}
