import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  // Readouts are public by link but never indexed.
  async headers() {
    return [{ source: '/readouts/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }] }]
  },
}

export default nextConfig
