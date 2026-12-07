import { NextRequest, NextResponse } from 'next/server'
import { getKanjiReferenceByChars } from '@/lib/kanji'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get('chars') ?? ''
  const chars = raw
    .split(',')
    .map((c) => c.trim())
    .filter(Boolean)

  if (chars.length === 0) {
    return NextResponse.json({ kanjiMap: {} })
  }

  try {
    const kanjiMap = await getKanjiReferenceByChars(chars)
    return NextResponse.json(
      { kanjiMap },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
      }
    )
  } catch (error) {
    console.error('[api/kanji/reference] Failed:', error)
    return NextResponse.json({ error: 'Failed to load kanji references' }, { status: 500 })
  }
}
