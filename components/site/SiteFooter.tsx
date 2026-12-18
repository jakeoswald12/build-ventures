import Link from "next/link";
import { Instagram, Linkedin, Twitter } from "lucide-react";
import { InstagramStrip } from "./InstagramStrip";
import { SOCIAL } from "./social";
import { FooterWord } from "./FooterWord";
import { NAV } from "./nav";
import { SHOW_INSTAGRAM_FEED } from "@/lib/site/hidden";
import styles from "./site.module.css";


/** Carbon footer on every page: the closing call to build, then the index. */
export function SiteFooter() {
  return (
    <footer className={`${styles.footer} keep-dark`} id="contact">
      <div className={styles.footerCta}>
        <h2 className={styles.footBig}>
          <span className={styles.outline}><FooterWord text="Build" /></span> with us.
        </h2>
        {SHOW_INSTAGRAM_FEED && <InstagramStrip />}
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
          </ul>
        </div>
        <div>
          <p className={styles.footLabel}>Studio</p>
          <div className={styles.footSocial}>
            <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram aria-hidden="true" size={22} strokeWidth={1.7} />
            </a>
            <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin aria-hidden="true" size={22} strokeWidth={1.7} />
            </a>
            <a href={SOCIAL.twitter} target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
              <Twitter aria-hidden="true" size={22} strokeWidth={1.7} />
            </a>
          </div>
          <p className={styles.footText}>Proven Founders + Brilliant Students = World-changing Companies</p>
          <p className={styles.footCopy}>©{new Date().getFullYear()} Build Ventures</p>
        </div>
      </div>

    </footer>
  );
}
