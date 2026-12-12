"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Sun } from "lucide-react";
import styles from "./site.module.css";

/**
 * Full-screen switch, after Nite Riot's: four corner brackets that point out
 * (go full screen) and turn to point in (leave full screen).
 */
export function FullscreenSwitch() {
  const [full, setFull] = useState(false);
  useEffect(() => {
    const on = () => setFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", on);
    return () => document.removeEventListener("fullscreenchange", on);
  }, []);
  const flip = () => {
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    else document.documentElement.requestFullscreen?.().catch(() => {});
  };
  return (
    <button
      type="button"
      className={`${styles.switch} ${styles.switchFull}`}
      data-on={full ? "" : undefined}
      onClick={flip}
      aria-label={full ? "Leave full screen" : "Go full screen"}
      title={full ? "Leave full screen" : "Full screen"}
    >
      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" className={styles.corners}>
        <path d="M2 7V2h5" />
        <path d="M13 2h5v5" />
        <path d="M18 13v5h-5" />
        <path d="M7 18H2v-5" />
        <path d="M10 7.5v5M7.5 10h5" className={styles.cross} />
      </svg>
    </button>
  );
}

/** Calls back whenever the page's light/dark class changes. */
const watchTheme = (cb: () => void) => {
  const o = new MutationObserver(cb);
  o.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => o.disconnect();
};

/** Light / dark switch. Dark unless this browser chose light. Shared with the readouts, and remembered in this browser. */
export function ThemeSwitch() {
  const dark = useSyncExternalStore(
    watchTheme,
    () => document.documentElement.classList.contains("readout-dark"),
    () => true,
  );
  const flip = () => {
    const d = document.documentElement.classList.toggle("readout-dark");
    try {
      localStorage.setItem("readout-theme", d ? "dark" : "light");
    } catch {}
  };
  return (
    <button
      type="button"
      className={`${styles.switch} ${styles.switchTheme}`}
      onClick={flip}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
    >
      {/* 20px with a 1.7 stroke (in the icon's 24-unit box) to match the full-screen and menu icons. */}
      {dark ? (
        <Sun size={20} strokeWidth={1.7} />
      ) : (
        // The moon is drawn here (lucide's classic crescent) so its inner curve can morph to a sliver on hover (site.module.css, .moon).
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className={styles.moon}>
          <path d="M12 3A6 6 0 0 0 21 12A9 9 0 1 1 12 3Z" />
        </svg>
      )}
    </button>
  );
}
