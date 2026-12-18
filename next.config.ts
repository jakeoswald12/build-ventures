import type { NextConfig } from 'next'
import { HIDDEN_PAGES } from './lib/site/hidden'

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  // The Builder's Quotient's server actions carry intake forms and upload metadata.
  experimental: { serverActions: { bodySizeLimit: '2mb' } },
  // The panel trial pages (/home2, /pitch2 …) became the real pages.
  async redirects() {
    const v2 = ['builder-scholars', 'pitch', 'bq', 'portfolio', 'team', 'thesis', 'contact']
    return [
      { source: '/home2', destination: '/', permanent: false },
      ...v2.map((p) => ({ source: `/${p}2`, destination: `/${p}`, permanent: false })),
    ]
  },
  // Readouts are public by link but never indexed.
  async headers() {
    const noindex = [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }]
    return [
      // Video chunks never change in place (a new cut gets a new folder), so browsers and the CDN can keep them.
      { source: '/videos/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/readouts/:path*', headers: noindex },
      // The Instagram desk is private.
      { source: '/desk-9b4q', headers: noindex },
      // A BQ results link belongs to one person.
      { source: '/bq/results/:path*', headers: noindex },
      // Pages held back for now (lib/site/hidden.ts): reachable by link, never indexed.
      ...HIDDEN_PAGES.flatMap((p) => [
        { source: p, headers: noindex },
        { source: `${p}/:path*`, headers: noindex },
      ]),
      // The How to Win guide is unlocked by a form, so it stays out of search.
      { source: '/how-to-win', headers: noindex },
    ]
  },
}

export default nextConfig
