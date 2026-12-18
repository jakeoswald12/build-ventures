import { NextResponse } from 'next/server'
import { GUIDE_COOKIE, GUIDE_PATH, isFormKind } from '@/lib/forms/forms'
import { VIDEO_BUCKET, db, markNotified, notify, saveSubmission } from '@/lib/forms/server'

export const runtime = 'nodejs'

/**
 * Every form on the site posts here: { form, fields, page, hp, t }.
 * `hp` is a honeypot field people never see and `t` is when the form was shown;
 * bots that fill the honeypot or submit instantly get a quiet "ok" and nothing is saved.
 */
export async function POST(req: Request) {
  let body: { form?: unknown; fields?: unknown; page?: unknown; hp?: unknown; t?: unknown; videoPath?: unknown }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Bad request' }, { status: 400 })
  }
  const { form } = body
  if (!isFormKind(form)) return NextResponse.json({ ok: false, error: 'Unknown form' }, { status: 400 })

  const raw = (body.fields && typeof body.fields === 'object' ? body.fields : {}) as Record<string, unknown>
  const fields: Record<string, string> = {}
  for (const [k, v] of Object.entries(raw).slice(0, 60)) {
    if (typeof v === 'string' || typeof v === 'boolean') fields[k.slice(0, 60)] = String(v).slice(0, 5000)
  }

  const isBot = (typeof body.hp === 'string' && body.hp.trim() !== '') || (typeof body.t === 'number' && Date.now() - body.t < 2500)
  if (isBot) return NextResponse.json({ ok: true })

  const email = Object.entries(fields).find(([k]) => k === 'email' || k.endsWith('-email'))?.[1]?.trim()
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: 'Please enter a valid email address.' }, { status: 422 })
  }

  let videoPath: string | undefined
  let videoLink: string | undefined
  if (form === 'pitch-upload') {
    videoPath = typeof body.videoPath === 'string' ? body.videoPath : undefined
    if (!videoPath || !/^20\d\d\/[\w.-]+$/.test(videoPath)) {
      return NextResponse.json({ ok: false, error: 'The video did not finish uploading. Please try again.' }, { status: 422 })
    }
    const [folder, file] = videoPath.split('/')
    const { data } = await db().storage.from(VIDEO_BUCKET).list(folder, { search: file, limit: 1 })
    if (!data?.some((o) => o.name === file)) {
      return NextResponse.json({ ok: false, error: 'The video did not finish uploading. Please try again.' }, { status: 422 })
    }
    const signed = await db().storage.from(VIDEO_BUCKET).createSignedUrl(videoPath, 60 * 60 * 24 * 7, { download: true })
    videoLink = signed.data?.signedUrl
  }

  const submission = {
    form,
    fields,
    videoPath,
    page: typeof body.page === 'string' ? body.page.slice(0, 300) : undefined,
    userAgent: req.headers.get('user-agent') ?? undefined,
  }
  let id: string
  try {
    ;({ id } = await saveSubmission(submission))
  } catch (e) {
    console.error('[forms] save failed', e)
    return NextResponse.json({ ok: false, error: 'Something went wrong saving your form. Please try again, or email jake@build.ventures.' }, { status: 500 })
  }
  const result = await notify(id, submission, videoLink)
  if (!result.ok) console.error('[forms] notify failed', result.error)
  await markNotified(id, result).catch(() => {})

  const res = NextResponse.json({ ok: true, ...(form === 'how-to-win-guide' ? { next: GUIDE_PATH } : {}) })
  if (form === 'how-to-win-guide') {
    res.cookies.set(GUIDE_COOKIE, '1', { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax', httpOnly: true, secure: process.env.NODE_ENV === 'production' })
  }
  return res
}
