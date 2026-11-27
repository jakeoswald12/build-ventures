import type { Metadata } from 'next'
import { Plain, styles } from '@/components/site/Plain'
import { ContactForm } from '@/components/forms/Wireframe'

export const metadata: Metadata = { title: 'Contact', description: 'Build with BUILD Ventures: founders, investors, schools and partners.' }

export default function ContactPage() {
  return (
    <Plain eyebrow="Get involved" title={<>Build <em>with us</em></>} lede="Founders, investors, schools, students and partners: tell us a little about you and we'll be in touch.">
      <section className={styles.section}>
        <div className={styles.split}>
          <div>
            <p className={styles.eyebrow}>Partner with us</p>
            <h2 className={styles.h2}>Say hello.</h2>
            <p className={styles.body}>Or book time with Jake and Lars directly.</p>
            <div className={styles.btnRow}>
              <a className={`${styles.btn} ${styles.btnGhost}`} href="https://cortex.austinchristianu.org/book/jake/lars">Book a meeting →</a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </Plain>
  )
}
