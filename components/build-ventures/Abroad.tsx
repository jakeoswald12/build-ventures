'use client'

import { useState, type ReactNode } from 'react'
import styles from './build.module.css'
import { GlobeMap } from './GlobeMap'
import { PhotoWall, type WallCell } from './PhotoWall'

const PLACES = [
  { key: 'Quito', city: 'Quito, Ecuador', note: 'First Pilot Summer 2027' },
  { key: 'Seville', city: 'Seville, Spain' },
  { key: 'London', city: 'London, England' },
  { key: 'Rome', city: 'Rome, Italy' },
]

/**
 * Slide 09: the globe beside a 2 × 2 wall of cities. Hovering a city shows
 * its photo across the wall, turns the globe to centre on it and enlarges its
 * pin a little.
 */
export function Abroad({ children }: { children: ReactNode }) {
  const [focus, setFocus] = useState<string | null>(null)
  const cells: WallCell[] = PLACES.map((p) => ({
    key: p.key,
    label: p.note ? `${p.city}, ${p.note}` : p.city,
    image: `/images/build-ventures/places/${p.key.toLowerCase()}.jpg`,
    node: (
      <span className={`${styles.placeCell} ${p.note ? styles.placeCellGold : ''}`}>
        <strong>{p.city}</strong>
        {p.note ? <span>{p.note}</span> : null}
      </span>
    ),
  }))
  return (
    <div className={styles.abroad}>
      <div className={styles.globeWrap}>
        <GlobeMap focus={focus} />
      </div>
      <div className={styles.abroadText}>
        <PhotoWall cells={cells} label="Study abroad cities" className={styles.placeWall} onActiveChange={setFocus} />
        {children}
      </div>
    </div>
  )
}
