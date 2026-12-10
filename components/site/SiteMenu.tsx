"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { NAV } from "./nav";
import styles from "./site.module.css";

/** The site's hamburger and the full-screen menu it opens (portaled to <body> so header blending can't touch it). Used on the main site and on readouts. */
export function SiteMenu({
  className,
  extra,
}: {
  className?: string;
  /** Optional control shown in the sheet's top row, between "Index" and "Close". */
  extra?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={`${styles.burger} ${className ?? ""}`}
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-label="Open menu"
      >
        <span />
        <span />
        <span />
      </button>
      {open &&
        createPortal(
          <div
            className={styles.sheet}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className={styles.sheetTop}>
              <span>Index</span>
              {extra}
              <button type="button" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
            <nav className={styles.sheetLinks}>
              {[{ href: "/", label: "Home" }, ...NAV].map((n, i) => (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <span>{String(i).padStart(2, "0")}</span>
                  {n.label}
                </Link>
              ))}
            </nav>
            <p className={styles.sheetFoot}>
              Proven founders + brilliant students = great companies.
            </p>
          </div>,
          document.body,
        )}
    </>
  );
}
