'use client'

import { useEffect, useState } from 'react'
import { Instagram } from 'lucide-react'
import { SOCIAL } from './social'
import styles from './site.module.css'

type Post = { id: string; href: string; src: string; alt: string }

/**
 * Seven Instagram tiles across the footer, newest first, from /api/instagram.
 * Until a token is set (or if the feed fails) the tiles are placeholders that
 * link to the profile.
 */
export function InstagramStrip() {
  const [posts, setPosts] = useState<Post[]>([])
  useEffect(() => {
    let live = true
    fetch('/api/instagram')
      .then((r) => (r.ok ? r.json() : { posts: [] }))
      .then((j: { posts?: Post[] }) => live && setPosts(j.posts ?? []))
      .catch(() => {})
    return () => {
      live = false
    }
  }, [])

  return (
    <ul className={styles.footInsta} aria-label="Latest on Instagram">
      {Array.from({ length: 7 }, (_, i) => {
        const p = posts[i]
        return (
          <li key={p?.id ?? i}>
            <a href={p?.href ?? SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label={p ? p.alt : 'Instagram'}>
              {p ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.src} alt={p.alt} loading="lazy" />
              ) : (
                <Instagram aria-hidden="true" size={28} strokeWidth={1.4} />
              )}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
