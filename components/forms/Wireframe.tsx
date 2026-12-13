'use client'

import { useState } from 'react'
import styles from './forms.module.css'

/**
 * Form wireframes. They look and behave like the real forms but send nothing
 * yet: Cortex (ACU's CRM) needs a form key and a trusted sender before these
 * can save. Submitting shows a note instead.
 */
function Done({ children }: { children: React.ReactNode }) {
  return <p className={styles.note}>{children}</p>
}

export function Field({ label, type = 'text', name, as, children, placeholder }: { label: string; type?: string; name: string; as?: 'textarea' | 'select'; children?: React.ReactNode; placeholder?: string }) {
  return (
    <div>
      <label className={styles.label} htmlFor={name}>{label}</label>
      {as === 'textarea' ? (
        <textarea id={name} name={name} className={styles.input} placeholder={placeholder} />
      ) : as === 'select' ? (
        <select id={name} name={name} className={styles.input} defaultValue="">
          {children}
        </select>
      ) : (
        <input id={name} name={name} type={type} className={styles.input} placeholder={placeholder} />
      )}
    </div>
  )
}

export function NominationForm() {
  const [students, setStudents] = useState(1)
  const [sent, setSent] = useState(false)
  return (
    <form className={styles.form} onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
      <fieldset className={`${styles.fieldset} ${styles.fieldsetFirst}`}>
        <legend className={styles.legend}>Your info</legend>
        <div className={styles.row}>
          <Field label="First name" name="first" />
          <Field label="Last name" name="last" />
        </div>
        <div className={styles.row}>
          <Field label="Work email" name="email" type="email" />
          <Field label="Phone" name="phone" type="tel" />
        </div>
        <div className={styles.row}>
          <Field label="Job title" name="title" />
          <Field label="School" name="school" />
        </div>
      </fieldset>
      {Array.from({ length: students }, (_, i) => (
        <fieldset key={i} className={styles.fieldset}>
          <legend className={styles.legend}>Student {i + 1}</legend>
          <div className={styles.row}>
            <Field label="First name" name={`s${i}-first`} />
            <Field label="Last name" name={`s${i}-last`} />
          </div>
          <div className={styles.row}>
            <Field label="Email" name={`s${i}-email`} type="email" />
            <Field label="Grade" name={`s${i}-grade`} as="select">
              <option value="" disabled>Choose one</option>
              <option>Junior (11th)</option>
              <option>Senior (12th)</option>
            </Field>
          </div>
        </fieldset>
      ))}
      {students < 3 && (
        <button type="button" className={`${styles.btn} ${styles.btnGhost}`} onClick={() => setStudents((n) => n + 1)} style={{ justifySelf: 'start' }}>
          + Add a student
        </button>
      )}
      <button type="submit" className={styles.btn} style={{ justifySelf: 'start' }}>Nominate</button>
      {sent && <Done>This form is a wireframe and has not sent anything. It will connect to Cortex before launch.</Done>}
    </form>
  )
}

export function ContactForm() {
  const [sent, setSent] = useState(false)
  return (
    <form className={styles.form} onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
      <div className={styles.row}>
        <Field label="First name" name="first" />
        <Field label="Last name" name="last" />
      </div>
      <div className={styles.row}>
        <Field label="Email" name="email" type="email" />
        <Field label="Phone" name="phone" type="tel" />
      </div>
      <div className={styles.row}>
        <Field label="I am a…" name="persona" as="select">
          <option value="" disabled>Choose one</option>
          <option>Founder</option>
          <option>Investor</option>
          <option>School or university</option>
          <option>Student or parent</option>
          <option>Ministry or partner</option>
          <option>Other</option>
        </Field>
        <Field label="Organization" name="org" />
      </div>
      <Field label="How can we help?" name="message" as="textarea" />
      <button type="submit" className={styles.btn} style={{ justifySelf: 'start' }}>Send</button>
      {sent && <Done>This form is a wireframe and has not sent anything. It will connect to Cortex before launch.</Done>}
    </form>
  )
}

/** A school's interest in partnering: who's asking, which school, and anything else. */
export function PartnerSchoolForm() {
  const [sent, setSent] = useState(false)
  return (
    <form className={styles.form} onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
      <div className={styles.row}>
        <Field label="First name" name="ps-first" />
        <Field label="Last name" name="ps-last" />
      </div>
      <div className={styles.row}>
        <Field label="Work email" name="ps-email" type="email" />
        <Field label="Your title" name="ps-title" />
      </div>
      <div className={styles.row}>
        <Field label="School website" name="ps-website" type="url" />
        <Field label="School type" name="ps-type" as="select">
          <option value="" disabled>Choose one</option>
          <option>High school</option>
          <option>College or university</option>
          <option>Homeschool community or co-op</option>
        </Field>
      </div>
      <Field label="Anything we should know?" name="ps-message" as="textarea" />
      <button type="submit" className={styles.btn} style={{ justifySelf: 'start' }}>Partner with us</button>
      {sent && <Done>This form is a wireframe and has not sent anything. It will connect to Cortex before launch.</Done>}
    </form>
  )
}

/** The How to Win guide: whoever fills this in gets the guide (and becomes the school's contact). */
export function GuideForm() {
  const [sent, setSent] = useState(false)
  return (
    <form className={styles.form} onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
      <div className={styles.row}>
        <Field label="First name" name="g-first" />
        <Field label="Last name" name="g-last" />
      </div>
      <div className={styles.row}>
        <Field label="Email" name="g-email" type="email" />
        <Field label="Phone" name="g-phone" type="tel" />
      </div>
      <div className={styles.row}>
        <Field label="Your title" name="g-title" />
        <Field label="School website" name="g-website" type="url" />
      </div>
      <label className={styles.check}>
        <input type="checkbox" name="g-texts" />
        <span>Yes, text me updates</span>
      </label>
      <p className={styles.fine}>
        By checking this box, you agree to receive automated text messages about the competition. Consent is not required to get the guide. Message and data rates may apply; reply STOP to opt out.
      </p>
      <button type="submit" className={styles.btn} style={{ justifySelf: 'start' }}>Get the guide</button>
      {sent && <Done>This form is a wireframe and has not sent anything. It will connect to Cortex before launch.</Done>}
    </form>
  )
}

/** The pitch page's submission: the teacher, the team, and the video file itself. */
export function UploadForm() {
  const [sent, setSent] = useState(false)
  const [file, setFile] = useState<string | null>(null)
  return (
    <form className={styles.form} onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
      <div className={styles.row}>
        <Field label="Teacher first name" name="u-first" />
        <Field label="Teacher last name" name="u-last" />
      </div>
      <div className={styles.row}>
        <Field label="Email" name="u-email" type="email" />
        <Field label="School" name="u-school" />
      </div>
      <div className={styles.row}>
        <Field label="Startup name" name="u-startup" />
        <Field label="Team members" name="u-team" placeholder="Names, comma separated" />
      </div>
      <label className={styles.drop} data-filled={file ? '' : undefined}>
        <input
          type="file"
          name="u-video"
          accept="video/*"
          className={styles.dropInput}
          onChange={(e) => setFile(e.target.files?.[0]?.name ?? null)}
        />
        <span className={styles.dropIcon} aria-hidden="true">↑</span>
        <span>
          <b>{file ?? 'Choose your pitch video'}</b>
          <small>{file ? 'Click to choose a different file' : 'MP4 or MOV, 2 minutes max. Drop it here or click to browse.'}</small>
        </span>
      </label>
      <button type="submit" className={styles.btn} style={{ justifySelf: 'start' }}>Submit your pitch</button>
      {sent && <Done>This form is a wireframe and has not uploaded anything. It will connect before submissions open.</Done>}
    </form>
  )
}

/** The thesis page's sign-up: who you are and how you want to help. */
export function InvolvedForm() {
  const [sent, setSent] = useState(false)
  return (
    <form className={styles.form} onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
      <div className={styles.row}>
        <Field label="First name" name="i-first" />
        <Field label="Last name" name="i-last" />
      </div>
      <div className={styles.row}>
        <Field label="Email" name="i-email" type="email" />
        <Field label="Phone" name="i-phone" type="tel" />
      </div>
      <div className={styles.row}>
        <Field label="I am a…" name="i-who" as="select">
          <option value="" disabled>Choose one</option>
          <option>Founder or operator</option>
          <option>Investor</option>
          <option>University or high school</option>
          <option>Parent or teacher</option>
          <option>Other</option>
        </Field>
        <Field label="Organization" name="i-org" />
      </div>
      <Field label="How would you like to help?" name="i-message" as="textarea" />
      <button type="submit" className={styles.btn} style={{ justifySelf: 'start' }}>Get involved</button>
      {sent && <Done>This form is a wireframe and has not sent anything. It will connect to Cortex before launch.</Done>}
    </form>
  )
}
