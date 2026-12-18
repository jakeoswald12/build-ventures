import type { MetadataRoute } from 'next'
import { isHidden } from '@/lib/site/hidden'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/builder-scholars', '/pitch', '/bq', '/bq/data', '/bq/data/directory', '/portfolio', '/team', '/thesis', '/thesis/the-inheritance', '/thesis/kings-and-cupbearers', '/thesis/sculptures-vs-fossils', '/thesis/critical-mass', '/contact'].filter((p) => !isHidden(p)).map((p) => ({ url: `https://build-ventures.com${p}` }))
}
