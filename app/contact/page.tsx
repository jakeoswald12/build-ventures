import type { Metadata } from 'next'
import { Page } from '@/components/bv/Page'
import { Section } from '@/components/bv/Section'
import { ContactForm } from '@/components/forms/Wireframe'
import styles from '@/components/bv/bv.module.css'

export const metadata: Metadata = { title: 'Contact', description: 'Build with Build Ventures: founders, investors, schools and partners.' }

/**
 * /contact: no hero; the form is the first screen. Title and lede on the left,
 * the form on the right in the same tinted, outlined panel as the home page's
 * partner-school form.
 */
export default function ContactPage() {
  return (
    <Page>
      <Section id="get-involved" n="01" label="Get involved">
        <div className={`${styles.split} ${styles.nominateSplit} ${styles.contactCenter}`}>
          <div>
            <h1 className={styles.secTitle} data-reveal>
              Get <em>involved.</em>
            </h1>
            <p className={styles.splitSide} data-reveal>
              Have any fun ideas for ways we could potentially collaborate? Fill out this form and we&apos;ll get back to you as soon as possible.
            </p>
          </div>
          <div className={styles.schoolsForm} data-reveal>
            <ContactForm />
          </div>
        </div>
      </Section>
    </Page>
  )
}
