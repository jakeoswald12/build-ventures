import Link from 'next/link'
import { NAV } from './nav'
import styles from './site.module.css'

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.wrap}>
        <div className={styles.footerGrid}>
          <span className={styles.footerMark} role="img" aria-label="BUILD Ventures" />
          <nav className={styles.footerLinks} aria-label="Footer">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href}>{n.label}</Link>
            ))}
          </nav>
        </div>
        <p className={styles.fine}>
          BUILD Ventures is a venture studio in partnership with{' '}
          <a href="https://www.austinchristianuniversity.org" target="_blank" rel="noopener noreferrer">Austin Christian University</a>. © {new Date().getFullYear()} BUILD Ventures.
        </p>
      </div>
    </footer>
  )
}
