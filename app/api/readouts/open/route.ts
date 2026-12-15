import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const { event, project, week, view, at, seconds } = await req.json()
    console.log(JSON.stringify({ type: 'readout_event', event, project, week, view, at, seconds }))
  } catch {}
  return new NextResponse(null, { status: 204 })
}
