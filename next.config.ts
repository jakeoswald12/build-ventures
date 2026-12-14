import type { NextConfig } from 'next'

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
      { source: '/readouts/:path*', headers: noindex },
      // The Instagram desk is private.
      { source: '/desk-9b4q', headers: noindex },
      // A BQ results link belongs to one person.
      { source: '/bq/results/:path*', headers: noindex },
    ]
  },
}

export default nextConfig
