import { NextResponse } from 'next/server'
import { VIDEO_MAX_BYTES, VIDEO_TYPES } from '@/lib/forms/forms'
import { VIDEO_BUCKET, db } from '@/lib/forms/server'

export const runtime = 'nodejs'

/**
 * Step one of a pitch video upload: hand the browser a one-time signed URL so the
 * file goes straight to Supabase Storage (videos are far too big to pass through
 * the site's own server). Step two is the normal form post to /api/forms.
 */
export async function POST(req: Request) {
  let body: { name?: unknown; size?: unknown; type?: unknown }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Bad request' }, { status: 400 })
  }
  const size = typeof body.size === 'number' ? body.size : 0
  const type = typeof body.type === 'string' ? body.type : ''
  const name = typeof body.name === 'string' ? body.name : 'video'
  if (!size || size > VIDEO_MAX_BYTES) return NextResponse.json({ ok: false, error: 'Videos can be up to 1 GB. Try exporting at 1080p.' }, { status: 422 })
  if (type && !VIDEO_TYPES.includes(type)) return NextResponse.json({ ok: false, error: 'Please choose a video file (MP4 or MOV).' }, { status: 422 })

  const ext = (name.match(/\.([a-z0-9]{2,5})$/i)?.[1] ?? 'mp4').toLowerCase()
  const stem = name.replace(/\.[^.]+$/, '').replace(/[^\w-]+/g, '-').replace(/-+/g, '-').slice(0, 60) || 'video'
  const path = `2027/${new Date().toISOString().slice(0, 10)}-${crypto.randomUUID().slice(0, 8)}-${stem}.${ext}`
  const { data, error } = await db().storage.from(VIDEO_BUCKET).createSignedUploadUrl(path)
  if (error || !data) {
    console.error('[forms] signed upload url failed', error)
    return NextResponse.json({ ok: false, error: 'Uploads are not available right now. Please try again shortly.' }, { status: 500 })
  }
  return NextResponse.json({ ok: true, path, url: data.signedUrl })
}
