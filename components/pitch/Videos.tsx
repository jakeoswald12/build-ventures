'use client'

import { useState } from 'react'
import { BrandVideo } from '@/components/bv/BrandVideo'
import styles from './videos.module.css'

/** A YouTube video (id) or a self-hosted file (src, with a poster image). */
type Video = { id: string; title: string; sub: string; src?: string; poster?: string }

const thumb = (v: Video) => v.poster ?? `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`

/**
 * One big player with a row of thumbnails under it. The player shows the
 * thumbnail until it is clicked (so nothing loads from YouTube until then);
 * a thumbnail below swaps it in and starts playing.
 */
export function VideoGallery({ videos }: { videos: Video[] }) {
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(false)
  const v = videos[current]
  return (
    <div className={styles.gallery}>
      <div className={styles.player}>
        {playing && v.src ? (
          <video key={v.id} src={v.src} poster={v.poster} controls autoPlay playsInline />
        ) : playing ? (
          <iframe
            key={v.id}
            src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={`${v.title}: ${v.sub}`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button type="button" className={styles.poster} onClick={() => setPlaying(true)} aria-label={`Play ${v.title}: ${v.sub}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={thumb(v)} alt="" />
            <span className={styles.play} aria-hidden="true">▶</span>
            <span className={styles.posterCap}>
              <b>{v.title}</b>
              <span>{v.sub}</span>
            </span>
          </button>
        )}
      </div>
      <ul className={styles.thumbs} aria-label="More videos">
        {videos.map((x, i) => (
          <li key={x.id}>
            <button
              type="button"
              aria-current={i === current ? 'true' : undefined}
              onClick={() => {
                setCurrent(i)
                setPlaying(true)
              }}
            >
              <span className={styles.thumbImg}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(x)} alt="" loading="lazy" />
              </span>
              <b>{x.title}</b>
              <span>{x.sub}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** A grid of pitch videos (self-hosted files) in Build's player, each labelled with the venture's name. */
export function PitchGrid({ items }: { items: { name: string; video: string }[] }) {
  return (
    <ul className={styles.grid}>
      {items.map((w, i) => (
        <li key={w.name} data-reveal style={{ '--d': i % 4 } as React.CSSProperties}>
          <BrandVideo src={w.video} title={`${w.name} pitch video`} ratio="16 / 9" compact />
          <b>{w.name}</b>
        </li>
      ))}
    </ul>
  )
}

/**
 * A stack of videos, one under another (the /pitch2 hackathon panel, where the
 * words stay put on the left while these scroll by on the right). Each shows
 * its thumbnail until clicked, then plays in place; nothing loads from YouTube
 * until then.
 */
export function VideoStack({ videos }: { videos: Video[] }) {
  const [playing, setPlaying] = useState<string | null>(null)
  return (
    <ol className={styles.stack}>
      {videos.map((v, i) => (
        <li key={v.id} data-reveal style={{ '--d': i % 2 } as React.CSSProperties}>
          <div className={styles.player}>
            {playing === v.id && v.src ? (
              <video src={v.src} poster={v.poster} controls autoPlay playsInline />
            ) : playing === v.id ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                title={`${v.title}: ${v.sub}`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : (
              <button type="button" className={styles.poster} onClick={() => setPlaying(v.id)} aria-label={`Play ${v.title}: ${v.sub}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(v)} alt="" loading="lazy" />
                <span className={styles.play} aria-hidden="true">▶</span>
                <span className={styles.posterCap}>
                  <b>{v.title}</b>
                  <span>{v.sub}</span>
                </span>
              </button>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
