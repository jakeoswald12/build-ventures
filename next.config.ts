import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  // The Builder's Quotient's server actions carry intake forms and upload metadata.
  experimental: { serverActions: { bodySizeLimit: '2mb' } },
  // Readouts are public by link but never indexed.
  async headers() {
    const noindex = [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }]
    return [
      { source: '/readouts/:path*', headers: noindex },
      // A BQ results link belongs to one person.
      { source: '/bq/results/:path*', headers: noindex },
    ]
  },
}

export default nextConfig
