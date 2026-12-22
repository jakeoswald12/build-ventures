'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { FormKind } from '@/lib/forms/forms'
import { VIDEO_MAX_BYTES } from '@/lib/forms/forms'
import styles from './forms.module.css'

/**
 * The site's forms. Each one posts to /api/forms, which saves the submission in
 * Supabase (form_submissions) and emails Jake and Lars. The pitch video goes
 * straight to Supabase Storage first, through a one-time signed URL.
 */
function Done({ children, error }: { children: React.ReactNode; error?: boolean }) {
  return (
    <p className={error ? `${styles.note} ${styles.noteError}` : styles.note} role={error ? 'alert' : 'status'}>
      {children}
    </p>
  )
}

type Status = { state: 'idle' } | { state: 'sending'; progress?: number } | { state: 'sent' } | { state: 'error'; message: string }

/** Every field in the form as text (checkboxes as "Yes" / "No"), minus the honeypot. */
function collect(form: HTMLFormElement) {
  const fields: Record<string, string> = {}
  for (const el of Array.from(form.elements) as HTMLInputElement[]) {
    if (!el.name || el.name === 'hp' || el.type === 'file' || el.type === 'submit') continue
    fields[el.name] = el.type === 'checkbox' ? (el.checked ? 'Yes' : 'No') : el.value
  }
  return fields
}

async function post(form: FormKind, el: HTMLFormElement, shownAt: number, extra?: { videoPath?: string }) {
  const res = await fetch('/api/forms', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ form, fields: collect(el), page: location.pathname, hp: (el.elements.namedItem('hp') as HTMLInputElement | null)?.value ?? '', t: shownAt, ...extra }),
  })
  const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; next?: string }
  if (!res.ok || !json.ok) throw new Error(json.error ?? 'Something went wrong. Please try again.')
  return json
}

/** Shared submit handling: sending state, errors, and the success note. */
function useSubmit(form: FormKind, onDone?: (r: { next?: string }) => void) {
  const [status, setStatus] = useState<Status>({ state: 'idle' })
  const shownAt = useRef(Date.now())
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status.state === 'sending') return
    setStatus({ state: 'sending' })
    try {
      const r = await post(form, e.currentTarget, shownAt.current)
      setStatus({ state: 'sent' })
      onDone?.(r)
    } catch (err) {
      setStatus({ state: 'error', message: err instanceof Error ? err.message : 'Something went wrong. Please try again.' })
    }
  }
  return { status, setStatus, onSubmit, shownAt }
}

/** A field people never see: bots fill it in, people don't. */
function Honeypot() {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
      <label>
        Leave this empty
        <input type="text" name="hp" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  )
}

function Submit({ status, children }: { status: Status; children: React.ReactNode }) {
  return (
    <button type="submit" className={styles.btn} style={{ justifySelf: 'start' }} disabled={status.state === 'sending'} aria-busy={status.state === 'sending'}>
      {status.state === 'sending' ? 'Sending…' : children}
    </button>
  )
}

function Feedback({ status, sent }: { status: Status; sent: React.ReactNode }) {
  if (status.state === 'sent') return <Done>{sent}</Done>
  if (status.state === 'error') return <Done error>{status.message}</Done>
  return null
}

export function Field({ label, type = 'text', name, as, children, placeholder, required, autoComplete }: { label: string; type?: string; name: string; as?: 'textarea' | 'select'; children?: React.ReactNode; placeholder?: string; required?: boolean; autoComplete?: string }) {
  return (
    <div>
      <label className={styles.label} htmlFor={name}>
        {label}
        {required ? <span className={styles.req} aria-hidden="true"> *</span> : null}
      </label>
      {as === 'textarea' ? (
        <textarea id={name} name={name} className={styles.input} placeholder={placeholder} required={required} />
      ) : as === 'select' ? (
        <select id={name} name={name} className={styles.input} defaultValue="" required={required}>
          {children}
        </select>
      ) : (
        <input id={name} name={name} type={type} className={styles.input} placeholder={placeholder} required={required} autoComplete={autoComplete} />
      )}
    </div>
  )
}

/** Builder Scholars: a teacher, administrator, student ministry leader or parent nominates up to three students. */
export function NominationForm() {
  const [students, setStudents] = useState(1)
  const { status, onSubmit } = useSubmit('nomination')
  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <Honeypot />
      <fieldset className={`${styles.fieldset} ${styles.fieldsetFirst}`}>
        <legend className={styles.legend}>Your info</legend>
        <div className={styles.row}>
          <Field label="First name" name="first" required autoComplete="given-name" />
          <Field label="Last name" name="last" required autoComplete="family-name" />
        </div>
        <div className={styles.row}>
          <Field label="Email" name="email" type="email" required autoComplete="email" />
          <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
        </div>
        <div className={styles.row}>
          <Field label="I am a…" name="persona" as="select" required>
            <option value="" disabled>Choose one</option>
            <option>Teacher or administrator</option>
            <option>Student ministry leader</option>
            <option>Parent</option>
            <option>Other</option>
          </Field>
          <Field label="Job title or role" name="title" required autoComplete="organization-title" />
        </div>
        <Field label="School, church or organization" name="school" required autoComplete="organization" />
      </fieldset>
      {Array.from({ length: students }, (_, i) => (
        <fieldset key={i} className={styles.fieldset}>
          <legend className={styles.legend}>Student {i + 1}</legend>
          <div className={styles.row}>
            <Field label="First name" name={`s${i}-first`} required />
            <Field label="Last name" name={`s${i}-last`} required />
          </div>
          <div className={styles.row}>
            <Field label="Email" name={`s${i}-email`} type="email" required />
            <Field label="Phone" name={`s${i}-phone`} type="tel" required />
          </div>
          <Field label="Grade" name={`s${i}-grade`} as="select" required>
            <option value="" disabled>Choose one</option>
            <option>High school junior</option>
            <option>High school senior</option>
            <option>College freshman</option>
            <option>College sophomore</option>
            <option>College junior</option>
            <option>College senior</option>
          </Field>
        </fieldset>
      ))}
      {students < 3 && status.state !== 'sent' && (
        <button type="button" className={`${styles.btn} ${styles.btnGhost}`} onClick={() => setStudents((n) => n + 1)} style={{ justifySelf: 'start' }}>
          + Add a student
        </button>
      )}
      <Submit status={status}>Nominate</Submit>
      <Feedback status={status} sent="Thank you. Your nomination is in, and we'll reach out to each student by email and text with next steps." />
    </form>
  )
}

export function ContactForm() {
  const { status, onSubmit } = useSubmit('contact')
  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <Honeypot />
      <div className={styles.row}>
        <Field label="First name" name="first" required autoComplete="given-name" />
        <Field label="Last name" name="last" required autoComplete="family-name" />
      </div>
      <div className={styles.row}>
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div className={styles.row}>
        <Field label="I am a…" name="persona" as="select" required>
          <option value="" disabled>Choose one</option>
          <option>Founder</option>
          <option>Investor</option>
          <option>School or university</option>
          <option>Student or parent</option>
          <option>Ministry or partner</option>
          <option>Other</option>
        </Field>
        <Field label="Organization" name="org" autoComplete="organization" />
      </div>
      <Field label="How can we help?" name="message" as="textarea" required />
      <Submit status={status}>Send</Submit>
      <Feedback status={status} sent="Thank you. Your message is in, and we'll get back to you soon." />
    </form>
  )
}

/** A school's interest in partnering: who's asking, which school, and anything else. */
export function PartnerSchoolForm() {
  const { status, onSubmit } = useSubmit('partner-school')
  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <Honeypot />
      <h3 className={styles.formTitle}>Let&apos;s Collaborate:</h3>
      <div className={styles.row}>
        <Field label="First name" name="ps-first" required autoComplete="given-name" />
        <Field label="Last name" name="ps-last" required autoComplete="family-name" />
      </div>
      <div className={styles.row}>
        <Field label="Work email" name="ps-email" type="email" required autoComplete="email" />
        <Field label="Your title" name="ps-title" autoComplete="organization-title" />
      </div>
      <div className={styles.row}>
        <Field label="School website" name="ps-website" required placeholder="yourschool.org" />
        <Field label="School type" name="ps-type" as="select" required>
          <option value="" disabled>Choose one</option>
          <option>High school</option>
          <option>College or university</option>
          <option>Homeschool community or co-op</option>
        </Field>
      </div>
      <Field label="Anything we should know?" name="ps-message" as="textarea" />
      <Submit status={status}>Partner with us</Submit>
      <Feedback status={status} sent="Thank you. We'll be in touch about partnering soon." />
    </form>
  )
}

/** The How to Win guide: whoever fills this in gets the guide (and becomes the school's contact). */
export function GuideForm() {
  const router = useRouter()
  const { status, onSubmit } = useSubmit('how-to-win-guide', (r) => router.push(r.next ?? '/how-to-win'))
  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <Honeypot />
      <div className={styles.row}>
        <Field label="First name" name="g-first" required autoComplete="given-name" />
        <Field label="Last name" name="g-last" required autoComplete="family-name" />
      </div>
      <div className={styles.row}>
        <Field label="Email" name="g-email" type="email" required autoComplete="email" />
        <Field label="Phone" name="g-phone" type="tel" autoComplete="tel" />
      </div>
      <div className={styles.row}>
        <Field label="Your title" name="g-title" required autoComplete="organization-title" />
        <Field label="School website" name="g-website" required placeholder="yourschool.org" />
      </div>
      <label className={styles.check}>
        <input type="checkbox" name="g-texts" />
        <span>Yes, text me updates</span>
      </label>
      <p className={styles.fine}>
        By checking this box, you agree to receive automated text messages about the competition. Consent is not required to get the guide. Message and data rates may apply; reply STOP to opt out.
      </p>
      <Submit status={status}>Get the guide</Submit>
      <Feedback status={status} sent="You're in. Opening the How to Win guide…" />
    </form>
  )
}

const mb = (n: number) => (n >= 1024 ** 3 ? `${(n / 1024 ** 3).toFixed(1)} GB` : `${Math.max(1, Math.round(n / 1024 ** 2))} MB`)

/** Send the file straight to Supabase Storage through its signed URL, reporting progress. */
function putFile(url: string, file: File, onProgress: (p: number) => void) {
  return new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('PUT', url)
    xhr.setRequestHeader('Content-Type', file.type || 'video/mp4')
    xhr.setRequestHeader('x-upsert', 'false')
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(e.loaded / e.total)
    xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error(`Upload failed (${xhr.status}). Please try again.`)))
    xhr.onerror = () => reject(new Error('The upload was interrupted. Check your connection and try again.'))
    xhr.send(file)
  })
}

/** The pitch page's submission: the teacher, the team, and the video file itself. */
export function UploadForm() {
  const [file, setFile] = useState<File | null>(null)
  const { status, setStatus, shownAt } = useSubmit('pitch-upload')
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status.state === 'sending') return
    const el = e.currentTarget
    if (!file) return setStatus({ state: 'error', message: 'Please choose your pitch video.' })
    if (file.size > VIDEO_MAX_BYTES) return setStatus({ state: 'error', message: 'Videos can be up to 1 GB. Try exporting at 1080p.' })
    setStatus({ state: 'sending', progress: 0 })
    try {
      const r = await fetch('/api/forms/upload-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: file.name, size: file.size, type: file.type }),
      })
      const up = (await r.json().catch(() => ({}))) as { ok?: boolean; url?: string; path?: string; error?: string }
      if (!r.ok || !up.ok || !up.url || !up.path) throw new Error(up.error ?? 'Uploads are not available right now.')
      await putFile(up.url, file, (p) => setStatus({ state: 'sending', progress: p }))
      setStatus({ state: 'sending', progress: 1 })
      await post('pitch-upload', el, shownAt.current, { videoPath: up.path })
      setStatus({ state: 'sent' })
    } catch (err) {
      setStatus({ state: 'error', message: err instanceof Error ? err.message : 'Something went wrong. Please try again.' })
    }
  }
  const progress = status.state === 'sending' ? status.progress : undefined
  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <Honeypot />
      <div className={styles.row}>
        <Field label="Teacher first name" name="u-first" required autoComplete="given-name" />
        <Field label="Teacher last name" name="u-last" required autoComplete="family-name" />
      </div>
      <div className={styles.row}>
        <Field label="Email" name="u-email" type="email" required autoComplete="email" />
        <Field label="School" name="u-school" required autoComplete="organization" />
      </div>
      <div className={styles.row}>
        <Field label="Startup name" name="u-startup" required />
        <Field label="Team members" name="u-team" placeholder="Names, comma separated" required />
      </div>
      <label className={styles.drop} data-filled={file ? '' : undefined}>
        <input
          type="file"
          name="u-video"
          accept="video/*"
          className={styles.dropInput}
          disabled={status.state === 'sending'}
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
        <span className={styles.dropIcon} aria-hidden="true">↑</span>
        <span>
          <b>{file?.name ?? 'Choose your pitch video'}</b>
          <small>{file ? `${mb(file.size)} · Click to choose a different file` : 'MP4 or MOV, 2 minutes max, up to 1 GB. Drop it here or click to browse.'}</small>
        </span>
      </label>
      {progress !== undefined && (
        <div className={styles.progress} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
          <span style={{ width: `${Math.round(progress * 100)}%` }} />
          <small>{progress < 1 ? `Uploading… ${Math.round(progress * 100)}%` : 'Saving…'}</small>
        </div>
      )}
      <Submit status={status}>Submit your pitch</Submit>
      <Feedback status={status} sent="Your pitch is in. We've received the video and your team's details." />
    </form>
  )
}

/** The thesis page's sign-up: who you are and how you want to help. */
export function InvolvedForm() {
  const { status, onSubmit } = useSubmit('get-involved')
  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <Honeypot />
      <div className={styles.row}>
        <Field label="First name" name="i-first" required autoComplete="given-name" />
        <Field label="Last name" name="i-last" required autoComplete="family-name" />
      </div>
      <div className={styles.row}>
        <Field label="Email" name="i-email" type="email" required autoComplete="email" />
        <Field label="Phone" name="i-phone" type="tel" autoComplete="tel" />
      </div>
      <div className={styles.row}>
        <Field label="I am a…" name="i-who" as="select" required>
          <option value="" disabled>Choose one</option>
          <option>Founder or operator</option>
          <option>Investor</option>
          <option>University or high school</option>
          <option>Parent or teacher</option>
          <option>Other</option>
        </Field>
        <Field label="Organization" name="i-org" autoComplete="organization" />
      </div>
      <Field label="How would you like to help?" name="i-message" as="textarea" />
      <Submit status={status}>Get involved</Submit>
      <Feedback status={status} sent="Thank you. We'll be in touch about how you can help." />
    </form>
  )
}
