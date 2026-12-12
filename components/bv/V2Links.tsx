'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

/** Live page → its "2" version. */
const V2: Record<string, string> = {
  '/': '/home2',
  '/builder-scholars': '/builder-scholars2',
  '/pitch': '/pitch2',
  '/bq': '/bq2',
  '/portfolio': '/portfolio2',
  '/team': '/team2',
  '/thesis': '/thesis2',
  '/contact': '/contact2',
}

const V2_PATHS = new Set(Object.values(V2))

/**
 * On the "2" pages (the full-screen panel trial), every link to a live page
 * that has a "2" version goes to that version instead, so the whole trial can
 * be clicked through. It rewrites the links' hrefs as they appear (menu,
 * footer, in-page) and catches clicks before Next's own Link handling.
 */
export function V2Links() {
  const router = useRouter()
  useEffect(() => {
    const map = (href: string | null) => {
      if (!href) return null
      let url: URL
      try {
        url = new URL(href, window.location.href)
      } catch {
        return null
      }
      if (url.origin !== window.location.origin) return null
      const path = url.pathname.replace(/\/$/, '') || '/'
      const to = V2[path] ?? (V2_PATHS.has(path) ? path : undefined)
      return to ? to + url.search + url.hash : null
    }
    const rewrite = () => {
      document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((a) => {
        const href = a.getAttribute('href')
        const to = map(href)
        if (to && href !== to) a.setAttribute('href', to)
      })
    }
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a || (a.target && a.target !== '_self')) return
      const to = map(a.getAttribute('href'))
      // Same-page links (#anchors) keep their own behaviour.
      if (!to || to.split(/[?#]/)[0] === window.location.pathname) return
      e.preventDefault()
      e.stopPropagation()
      router.push(to)
    }
    rewrite()
    const mo = new MutationObserver(rewrite)
    mo.observe(document.body, { childList: true, subtree: true })
    document.addEventListener('click', onClick, true)
    return () => {
      mo.disconnect()
      document.removeEventListener('click', onClick, true)
    }
  }, [router])
  return null
}
