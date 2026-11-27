import { SiteFooter } from '@/components/site/SiteFooter'
import { Reveal } from './Reveal'

/** A page body: scroll reveals on, footer at the end. */
export function Page({ children }: { children: React.ReactNode }) {
  return (
    <main>
      <Reveal />
      {children}
      <SiteFooter />
    </main>
  )
}
