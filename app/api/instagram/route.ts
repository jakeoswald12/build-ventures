/**
 * The footer's Instagram strip: the latest posts from @build__ventures.
 * INSTAGRAM_ACCESS_TOKEN is a never-expiring system-user token from the Meta
 * app "Build Ventures Website" (Instagram API, Unified Login), so it reads the
 * account through the Graph API by its Instagram user id. Cached for an hour.
 * Without a token, or if Meta refuses, it returns no posts and the strip shows
 * placeholder tiles that link to the profile.
 */
const IG_USER_ID = process.env.INSTAGRAM_USER_ID ?? '17841424188202711' 
export const revalidate = 3600

type Media = { id: string; media_type: string; media_url?: string; thumbnail_url?: string; permalink: string; caption?: string }

export async function GET() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN
  if (!token) return Response.json({ posts: [] })
  try {
    const url = `https://graph.facebook.com/v21.0/${IG_USER_ID}/media?fields=id,media_type,media_url,thumbnail_url,permalink,caption&limit=12&access_token=${encodeURIComponent(token)}`
    const r = await fetch(url, { next: { revalidate: 3600 } })
    if (!r.ok) {
      console.warn('[instagram] feed request failed', r.status, (await r.text()).slice(0, 300))
      return Response.json({ posts: [] })
    }
    const j = (await r.json()) as { data?: Media[] }
    console.info('[instagram] feed ok,', (j.data ?? []).length, 'posts')
    const posts = (j.data ?? [])
      .map((p) => ({
        id: p.id,
        href: p.permalink,
        src: p.media_type === 'VIDEO' ? p.thumbnail_url : p.media_url,
        alt: (p.caption ?? 'Instagram post').slice(0, 140),
      }))
      .filter((p) => p.src)
      .slice(0, 7)
    return Response.json({ posts })
  } catch {
    return Response.json({ posts: [] })
  }
}
