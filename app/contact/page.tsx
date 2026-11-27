import type { Metadata } from 'next'
import { BOOK_URL } from '@/lib/data/build'
import { Page } from '@/components/bv/Page'
import { PageHero, Section } from '@/components/bv/Section'
import { ContactForm } from '@/components/forms/Wireframe'
import styles from '@/components/bv/bv.module.css'

export const metadata: Metadata = { title: 'Contact', description: 'Build with BUILD Ventures: founders, investors, schools and partners.' }

export default function ContactPage() {
  return (
    <Page>
      <PageHero label="(Index) Contact" meta={['Founders', 'Investors', 'Schools', 'Students']} title="Say hello" lede="Founders, investors, schools, students and partners: tell us a little about you and we'll be in touch." />
      <Section n="01" label="Partner with us" aside="Or book time">
        <div className={styles.split}>
          <div className={styles.splitSide} data-reveal>
            <p>Rather talk it through? Book time with Jake and Lars directly.</p>
            <a className={styles.bigLink} href={BOOK_URL}>
              Book a meeting <span aria-hidden="true">↗</span>
            </a>
          </div>
          <ContactForm />
        </div>
      </Section>
    </Page>
  )
}
