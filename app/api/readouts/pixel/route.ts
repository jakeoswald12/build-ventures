/* Email open pixel. Apple Mail and some others preload images, so email opens are
   a rough signal; page opens (the beacon on the readout) are the reliable one. */
const GIF = Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64')

export async function GET(req: Request) {
  const u = new URL(req.url)
  console.log(JSON.stringify({ type: 'readout_email_open', token: u.searchParams.get('r'), week: u.searchParams.get('w'), kind: u.searchParams.get('k') ?? 'weekly', at: new Date().toISOString() }))
  return new Response(GIF, { headers: { 'content-type': 'image/gif', 'cache-control': 'no-store, private' } })
}
