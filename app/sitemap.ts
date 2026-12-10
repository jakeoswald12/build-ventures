import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/builder-scholars', '/pitch', '/team', '/thesis', '/thesis/the-inheritance', '/thesis/kings-and-cupbearers', '/thesis/sculptures-vs-fossils', '/thesis/critical-mass', '/contact'].map((p) => ({ url: `https://build-ventures.com${p}` }))
}
