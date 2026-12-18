import 'server-only'
import { createClient } from '@supabase/supabase-js'
import { FORMS, type FormKind } from './forms'

/**
 * Form submissions: stored in the Build Ventures Supabase project
 * (public.form_submissions; pitch videos in the private pitch-videos bucket)
 * and announced by email through Resend.
 *
 * Env: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY,
 * optional FORMS_NOTIFY_TO (comma separated) and FORMS_FROM.
 */
export const VIDEO_BUCKET = 'pitch-videos'
const NOTIFY_TO = (process.env.FORMS_NOTIFY_TO ?? 'jake@austinchristianu.org,lars@austinchristianu.org')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)
const FROM = (process.env.FORMS_FROM ?? 'Build Ventures <forms@build-ventures.com>').trim()

export function db() {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL ?? '').trim()
  const key = (process.env.SUPABASE_SERVICE_ROLE_KEY ?? '').trim()
  if (!url || !key) throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY')
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } })
}

export type Submission = {
  form: FormKind
  fields: Record<string, string>
  page?: string
  userAgent?: string
  videoPath?: string
}

/** Pull the common contact fields out of a form's own field names (first/g-first/u-first …). */
function pick(fields: Record<string, string>, key: string) {
  const hit = Object.entries(fields).find(([k]) => k === key || k.endsWith(`-${key}`))
  return hit?.[1]?.trim() || null
}

export async function saveSubmission(s: Submission) {
  const fields = s.fields
  const row = {
    form: s.form,
    first_name: pick(fields, 'first'),
    last_name: pick(fields, 'last'),
    email: pick(fields, 'email')?.toLowerCase() ?? null,
    phone: pick(fields, 'phone'),
    organization: pick(fields, 'org') ?? pick(fields, 'school') ?? pick(fields, 'website'),
    fields,
    video_path: s.videoPath ?? null,
    page: s.page ?? null,
    user_agent: s.userAgent?.slice(0, 400) ?? null,
  }
  const { data, error } = await db().from('form_submissions').insert(row).select('id').single()
  if (error) throw new Error(`Could not save submission: ${error.message}`)
  return { id: data.id as string, row }
}

const esc = (v: string) => v.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)
/** "g-first" → "First", "s0-grade" → "S0 grade" */
const labelOf = (k: string) => {
  const bare = k.replace(/^(g|u|i|ps)-/, '').replace(/^s(\d+)-/, (_, n) => `Student ${+n + 1} `)
  return bare.charAt(0).toUpperCase() + bare.slice(1).replace(/-/g, ' ')
}

/** Email Jake and Lars about a submission. Never throws: a failed email must not lose the submission. */
export async function notify(id: string, s: Submission, videoLink?: string) {
  const key = (process.env.RESEND_API_KEY ?? '').trim()
  const title = FORMS[s.form].title
  const name = [pick(s.fields, 'first'), pick(s.fields, 'last')].filter(Boolean).join(' ')
  const email = pick(s.fields, 'email')
  const rows = Object.entries(s.fields)
    .filter(([, v]) => v && v.trim())
    .map(([k, v]) => `<tr><td style="padding:6px 14px 6px 0;color:#6b6a64;vertical-align:top;white-space:nowrap">${esc(labelOf(k))}</td><td style="padding:6px 0;color:#0e0e0c">${esc(v).replace(/\n/g, '<br>')}</td></tr>`)
    .join('')
  const html = `<div style="font-family:-apple-system,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.5;color:#0e0e0c">
<p style="margin:0 0 4px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#ff5a1f;font-weight:700">build-ventures.com</p>
<h1 style="margin:0 0 16px;font-size:22px">New ${esc(title.toLowerCase())}${name ? ` from ${esc(name)}` : ''}</h1>
<table style="border-collapse:collapse">${rows}</table>
${videoLink ? `<p style="margin:18px 0 0"><a href="${esc(videoLink)}" style="color:#ff5a1f;font-weight:700">Download the video</a> <span style="color:#6b6a64">(link works for 7 days; the file stays in Supabase › Storage › pitch-videos)</span></p>` : ''}
<p style="margin:22px 0 0;font-size:12px;color:#6b6a64">Saved in Supabase (Build Ventures › form_submissions) as ${esc(id)}${s.page ? ` · sent from ${esc(s.page)}` : ''}</p>
</div>`
  if (!key) return { ok: false, error: 'RESEND_API_KEY is not set' }
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: FROM,
        to: NOTIFY_TO,
        reply_to: email ?? undefined,
        subject: `${title}${name ? `: ${name}` : ''}`,
        html,
      }),
    })
    if (!res.ok) return { ok: false, error: `Resend ${res.status}: ${(await res.text()).slice(0, 300)}` }
    return { ok: true as const }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) }
  }
}

export async function markNotified(id: string, result: { ok: boolean; error?: string }) {
  await db()
    .from('form_submissions')
    .update(result.ok ? { notified_at: new Date().toISOString() } : { notify_error: result.error?.slice(0, 500) ?? 'unknown' })
    .eq('id', id)
}
