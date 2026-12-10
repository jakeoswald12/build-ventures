'use client'

import Link from 'next/link'
import { useState } from 'react'
import { PERSONAS } from '@/lib/data/home'
import styles from './personas.module.css'

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * (Who it's for) One row per kind of person: who, big, and what they get,
 * small. Pointing at a row fills it orange and shows "Learn more"; clicking
 * opens it to the fuller story, one row open at a time.
 */
export function Personas() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <ol className={styles.rows}>
      {PERSONAS.map((p, i) => {
        const on = open === i
        const id = `persona-${i}`
        return (
          <li key={p.who} className={styles.row} data-open={on ? '' : undefined} data-reveal style={{ '--d': i } as React.CSSProperties}>
            <button type="button" className={styles.head} aria-expanded={on} aria-controls={id} onClick={() => setOpen(on ? null : i)}>
              <span className={styles.n}>{pad(i + 1)}</span>
              <span className={styles.who}>For {p.who.toLowerCase()}</span>
              <span className={styles.what}>{p.what}</span>
              <span className={styles.more}>{on ? 'Close −' : 'Learn more +'}</span>
            </button>
            <div id={id} className={styles.panel} role="region" aria-label={`For ${p.who.toLowerCase()}`}>
              <div className={styles.inner}>
                <div className={styles.lead}>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                  <Link className={styles.cta} href={p.cta.href}>
                    {p.cta.label} <span aria-hidden="true">→</span>
                  </Link>
                </div>
                <div className={styles.side}>
                  {p.list ? (
                    <>
                      <p className={styles.listLabel}>{p.listLabel}</p>
                      <ul className={styles.list}>
                        {p.list.map((x) => (
                          <li key={x.t}>
                            <b>{x.t}</b>
                            <span>{x.d}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : null}
                  {p.quote ? (
                    <figure className={styles.quote}>
                      <blockquote>“{p.quote.text}”</blockquote>
                      <figcaption>
                        {p.quote.photo ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={p.quote.photo} alt="" />
                        ) : null}
                        <span>
                          <b>{p.quote.name}</b>
                          {p.quote.role}
                        </span>
                      </figcaption>
                    </figure>
                  ) : null}
                </div>
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
