'use client'

import { useState } from 'react'
import styles from '@/components/bv/bv.module.css'

type Rule = { title: string; body: React.ReactNode }

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Rules and rubric (/pitch2), and any other stack of opening rows: every row starts closed, opening one closes any
 * other, and each slides open and shut the way the home page's Factory rows do.
 * Same look as /pitch's rows (number, title, + / −, orange fill on hover).
 */
export function RulesAccordion({ rules, plusOnHover = false, className }: { rules: Rule[]; plusOnHover?: boolean; className?: string }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div className={[styles.rules, styles.rulesAnimated, plusOnHover ? styles.rulesHoverPlus : '', className ?? ''].join(' ').trim()}>
      {rules.map((r, i) => {
        const on = open === i
        const id = `rule-${i}`
        return (
          <div key={r.title} className={styles.ruleItem} data-open={on ? '' : undefined} data-reveal>
            <button type="button" className={styles.ruleHead} aria-expanded={on} aria-controls={id} onClick={() => setOpen(on ? null : i)}>
              <span>{pad(i + 1)}</span>
              {r.title}
            </button>
            <div id={id} className={styles.rulePanel} role="region" aria-label={r.title}>
              <div className={styles.ruleInner}>{r.body}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
