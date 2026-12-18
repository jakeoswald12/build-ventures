'use client'

import { useState } from 'react'
import styles from './bv.module.css'

/**
 * "See all advisors": the rest of the advisors open in place below the featured
 * row, so the page doesn't send people to the Team page while it is hidden.
 */
export function AdvisorsMore({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      {open && <div className={styles.advisorsMore} id="all-advisors">{children}</div>}
      <div className={`${styles.split} ${styles.advisorsCta}`}>
        <span />
        <button
          type="button"
          className={styles.bigLink}
          aria-expanded={open}
          aria-controls="all-advisors"
          onClick={() => setOpen((o) => !o)}
          data-reveal
        >
          {open ? (
            <>Show fewer <span aria-hidden="true">↑</span></>
          ) : (
            <>See all advisors <span aria-hidden="true">↓</span></>
          )}
        </button>
      </div>
    </>
  )
}
