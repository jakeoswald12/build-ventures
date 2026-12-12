import { BqLanding } from '@/bq/components/marketing/BqLanding'
import { getProfiledEntrepreneurCount } from '@/bq/lib/queries/entrepreneurs'

/** /bq2: the live /bq landing, as full-screen panels (see app/(v2)/layout.tsx). Same founder count, refreshed hourly. */
export const revalidate = 3600

const FOUNDER_COUNT_FALLBACK = 248

export const metadata = { title: { absolute: "Builder's Quotient — Build" } }

export default async function Bq2Page() {
  const founderCount = (await getProfiledEntrepreneurCount()) ?? FOUNDER_COUNT_FALLBACK
  return <BqLanding founderCount={founderCount} />
}
