import { NextRequest, NextResponse } from 'next/server'
import { getKanjiVocabExtras } from '@/lib/kanji'

export const dynamic = 'force-dynamic'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ character: string }> }
) {
  const { character } = await params
  const decoded = decodeURIComponent(character).trim()
  if (!decoded) {
    return NextResponse.json({ error: 'Invalid character' }, { status: 400 })
  }

  const vocabId = request.nextUrl.searchParams.get('vocabId')?.trim() || undefined

  try {
    const vocabs = await getKanjiVocabExtras(decoded, vocabId)
    return NextResponse.json(
      { vocabs },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
      }
    )
  } catch (error) {
    console.error('[api/kanji/[character]/examples] Failed:', error)
    return NextResponse.json({ error: 'Failed to load examples' }, { status: 500 })
  }
}
