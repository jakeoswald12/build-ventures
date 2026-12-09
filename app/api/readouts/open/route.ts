import { NextResponse } from 'next/server'

/* Open tracking for readouts. Each recipient's link carries their own token, so an
   open is tied to one person. Pilot: events go to the Vercel function log.
   Next step: write them to a readout_events table (Supabase) for the staff dashboard. */
export async function POST(req: Request) {
  try {
    const body = await req.json()
    console.log(JSON.stringify({ type: 'readout_event', ...body, ua: req.headers.get('user-agent') }))
  } catch {}
  return new NextResponse(null, { status: 204 })
}
