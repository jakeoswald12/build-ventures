'use client'

import { useEffect, useRef, useState } from 'react'
import { STORY, STORY_PHOTOS } from '@/lib/data/build'
import { BrandVideo } from './BrandVideo'
import styles from './bv.module.css'

/**
 * Student spotlight: one real story, start to finish. The six beats run down
 * the right; the photos sit in a stack on the left, and the stack follows the
 * story — scroll a beat into the middle of the screen (or point at it) and a
 * new print slides to the top.
 */
export function Spotlight({ still = false, title, video }: { still?: boolean; title?: React.ReactNode; video?: { src: string; poster: string; title: string } } = {}) {
  const [beat, setBeat] = useState(0)
  const refs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setBeat(Number((e.target as HTMLElement).dataset.beat))
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const top = beat % STORY_PHOTOS.length

  return (
    <div className={title ? `${styles.spot} ${styles.spotPinned}` : styles.spot}>
      <div className={styles.spotStage}>
        {/* With a title, the title rides in the pinned left column with the photo (/home2). */}
        {title ? (
          <h2 className={styles.secTitle} data-reveal>
            {title}
          </h2>
        ) : null}
        {video ? (
          <BrandVideo src={video.src} poster={video.poster} title={video.title} />
        ) : still ? (
          // One still photo in place of the shuffling stack.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={STORY_PHOTOS[0].src} alt={STORY_PHOTOS[0].alt} className={styles.spotStill} style={{ objectPosition: STORY_PHOTOS[0].pos }} />
        ) : (
        <div className={styles.stack}>
          {STORY_PHOTOS.map((p, i) => {
            const depth = (i - top + STORY_PHOTOS.length) % STORY_PHOTOS.length
            return (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={p.src}
                src={p.src}
                alt={depth === 0 ? p.alt : ''}
                className={styles.stackImg}
                style={{ '--k': depth, objectPosition: p.pos } as React.CSSProperties}
                loading="lazy"
              />
            )
          })}
        </div>
        )}
      </div>
      <ol className={styles.story}>
        {STORY.map((s, i) => (
          <li
            key={s.t}
            ref={(el) => {
              refs.current[i] = el
            }}
            data-beat={i}
            data-on={beat === i ? '' : undefined}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setBeat(i)}
          >
            <span>{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
