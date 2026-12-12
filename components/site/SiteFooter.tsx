import Link from "next/link";
import { FooterWord } from "./FooterWord";
import { NAV } from "./nav";
import styles from "./site.module.css";

const BOOK = "https://cortex.austinchristianu.org/book/jake/lars";

/** Carbon footer on every page: the closing call to build, then the index. */
export function SiteFooter() {
  return (
    <footer className={`${styles.footer} keep-dark`} id="contact">
      <div className={styles.footerCta}>
        <h2 className={styles.footBig}>
          <span className={styles.outline}><FooterWord text="Build" /></span> with us.
        </h2>
        <div className={styles.footActions}>
          <a className={styles.pill} href={BOOK}>
            Meet with Jake &amp; Lars <span aria-hidden="true">↗</span>
          </a>
          <Link
            className={`${styles.pill} ${styles.pillGhost}`}
            href="/contact"
          >
            Say hello <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <div className={styles.footCols}>
        <div>
          <p className={styles.footLabel}>Index</p>
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className={styles.footLabel}>Ways in</p>
          <ul>
            <li>
              <Link href="/builder-scholars#nominate">Nominate a student</Link>
            </li>
            <li>
              <Link href="/pitch">Enter the Pitch Competition</Link>
            </li>
            <li>
              <Link href="/contact">Bring us a project</Link>
            </li>
            <li>
              <a href={BOOK}>Partner or invest</a>
            </li>
          </ul>
        </div>
        <div>
          <p className={styles.footLabel}>Studio</p>
          <p className={styles.footText}>
            A venture studio for the Kingdom economy, in partnership with{" "}
            <a
              href="https://www.austinchristianuniversity.org"
              target="_blank"
              rel="noopener noreferrer"
            >
              Austin Christian University
            </a>
            .
          </p>
          <p className={styles.footCopy}>©{new Date().getFullYear()} Build Ventures</p>
        </div>
      </div>

    </footer>
  );
}
