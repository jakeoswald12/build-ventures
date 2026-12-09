import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: ['/partners', '/readouts', '/api/readouts'] }, sitemap: 'https://build-ventures.com/sitemap.xml' }
}
