'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { NAV } from './nav'
import styles from './site.module.css'


/**
 * Fixed over every page. The wordmark and links are transparent to what is
 * behind them (see .logo and .navLink in site.module.css), so they stay legible
 * over cream panels, navy panels and photos alike.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <Link href="/" aria-label="BUILD Ventures home" className={styles.logoLink}>
        <span className={styles.logo} />
      </Link>
      <header className={styles.header}>
        <nav className={styles.nav} aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={styles.navLink}>
              {n.label}
            </Link>
          ))}
        </nav>
        <button type="button" className={styles.menuButton} onClick={() => setOpen(true)} aria-expanded={open}>
          Menu
        </button>
      </header>
      {open && (
        <div className={styles.sheet} role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" className={styles.sheetClose} onClick={() => setOpen(false)}>
            Close
          </button>
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
        </div>
      )}
    </>
  )
}
