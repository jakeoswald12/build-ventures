import { SiteFooter } from './SiteFooter'
import styles from './site.module.css'

/** A plain vertical page in the BUILD look: hero, then sections, then the footer. */
export function Plain({ eyebrow, title, lede, children }: { eyebrow: string; title: React.ReactNode; lede?: React.ReactNode; children: React.ReactNode }) {
  return (
    <main>
      <div className={styles.wrap}>
        <header className={styles.pageHero}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 className={styles.h1}>{title}</h1>
          {lede && <p className={styles.lede}>{lede}</p>}
        </header>
        {children}
      </div>
      <SiteFooter />
    </main>
  )
}

export { styles }
