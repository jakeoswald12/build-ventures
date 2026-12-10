import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/builder-scholars', '/pitch', '/team', '/contact'].map((p) => ({ url: `https://build-ventures.com${p}` }))
}
