'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV } from './nav'
import styles from './site.module.css'

/* Georgetown, Texas: local time, ticking once a second (the minute changes in place). */
const fmt = new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Chicago' })
const subscribe = (cb: () => void) => {
  const t = window.setInterval(cb, 1000)
  return () => window.clearInterval(t)
}
const useClock = () => useSyncExternalStore(subscribe, () => fmt.format(new Date()), () => '')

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
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const time = useClock()
  const path = usePathname()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  // Readouts carry their own plain header.
  if (path?.startsWith('/readouts')) return null

  return (
    <>
      <Wordmark />
      <header className={styles.bar}>
        <div className={styles.barLeft}>
          <span>Georgetown, TX</span>
          <span className={styles.sep}>{'//'}</span>
          <span className={styles.clock}>
            <i className={styles.dot} />
            {time || '--:--'}
          </span>
          <span className={styles.coords}>30.63°N 97.68°W</span>
        </div>
        <nav className={styles.barRight} aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={styles.navLink} aria-current={path === n.href ? 'page' : undefined}>
              {n.label}
              {n.n ? <sup>({n.n})</sup> : null}
            </Link>
          ))}
        </nav>
        <button type="button" className={styles.menuButton} onClick={() => setOpen(true)} aria-expanded={open}>
          Menu
        </button>
      </header>
      {open && (
        <div className={styles.sheet} role="dialog" aria-modal="true" aria-label="Menu">
          <div className={styles.sheetTop}>
            <span>Index</span>
            <button type="button" onClick={() => setOpen(false)}>Close</button>
          </div>
          <nav className={styles.sheetLinks}>
            {[{ href: '/', label: 'Home' }, ...NAV].map((n, i) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} style={{ '--i': i } as React.CSSProperties}>
                <span>{String(i).padStart(2, '0')}</span>
                {n.label}
              </Link>
            ))}
          </nav>
          <p className={styles.sheetFoot}>Proven founders + brilliant students = great companies.</p>
        </div>
      )}
    </>
  )
}
