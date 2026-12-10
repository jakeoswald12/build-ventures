import { NextResponse, type NextRequest } from 'next/server'

/**
 * The reader's local temperature for the header. Vercel tells us roughly where
 * the request came from (city-level, from the IP address); Open-Meteo, which
 * needs no key, gives the current temperature there. Nothing is stored. US
 * readers get Fahrenheit, everyone else Celsius.
 */
export async function GET(req: NextRequest) {
  const lat = req.headers.get('x-vercel-ip-latitude')
  const lon = req.headers.get('x-vercel-ip-longitude')
  const country = req.headers.get('x-vercel-ip-country')
  if (!lat || !lon) return NextResponse.json({ temp: null }, { headers: { 'Cache-Control': 'no-store' } })

  const unit = !country || country === 'US' ? 'fahrenheit' : 'celsius'
  try {
    const r = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&current=temperature_2m&temperature_unit=${unit}`,
      { next: { revalidate: 900 } },
    )
    const j = (await r.json()) as { current?: { temperature_2m?: number } }
    const t = j.current?.temperature_2m
    return NextResponse.json(
      { temp: typeof t === 'number' ? Math.round(t) : null, unit: unit === 'fahrenheit' ? 'F' : 'C' },
      { headers: { 'Cache-Control': 'private, max-age=900' } },
    )
  } catch {
    return NextResponse.json({ temp: null }, { headers: { 'Cache-Control': 'no-store' } })
  }
}
