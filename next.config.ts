import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  // The portfolio now lives on the Builder Scholars page.
  async redirects() {
    return [{ source: '/portfolio', destination: '/builder-scholars#projects', permanent: false }]
  },
  // Readouts are public by link but never indexed.
  async headers() {
    return [{ source: '/readouts/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }] }]
  },
}

export default nextConfig
