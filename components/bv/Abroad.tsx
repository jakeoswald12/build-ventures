'use client'

import { useState } from 'react'
import { ABROAD_NOTES, PLACES } from '@/lib/data/build'
import { GlobeMap } from '@/components/viz/GlobeMap'
import styles from './bv.module.css'

/**
 * Summers abroad: the four cities as a big ruled list beside a globe. Pointing
 * at a city turns the globe to it and lays its photograph under the list.
 */
export function Abroad({ notes = ABROAD_NOTES }: { notes?: string[] } = {}) {
  const [focus, setFocus] = useState<string | null>(null)
  return (
    <div className={styles.abroad}>
      <div className={styles.globeBox} data-reveal>
        <GlobeMap focus={focus} />
      </div>
      <div>
        <ul className={styles.cities} onPointerLeave={() => setFocus(null)}>
          {PLACES.map((p, i) => (
            <li
              key={p.key}
              data-on={focus === p.key ? '' : undefined}
              onPointerEnter={() => setFocus(p.key)}
              onClick={() => setFocus(p.key)}
              data-reveal
              style={{ '--d': i } as React.CSSProperties}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/build-ventures/places/${p.key.toLowerCase()}.jpg`} alt="" loading="lazy" />
              <span className={styles.cityN}>{String(i + 1).padStart(2, '0')}</span>
              <span className={styles.cityName}>{p.city}</span>
              <span className={styles.cityMeta}>
                {p.country}
                {p.note ? <b>{p.note}</b> : null}
              </span>
            </li>
          ))}
        </ul>
        <div className={styles.notes}>
          {notes.map((n) => (
            <p key={n.slice(0, 20)} data-reveal>
              {n}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}
