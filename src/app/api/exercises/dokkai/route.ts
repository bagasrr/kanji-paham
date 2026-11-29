import { NextRequest, NextResponse } from 'next/server'
import {
  normalizeDokkaiLimit,
  normalizeDokkaiPage,
  normalizeDokkaiStatus,
  queryDokkaiPassages,
} from '@/lib/exercises'
import { getAllKanjiReferenceMap } from '@/lib/kanji'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = normalizeDokkaiPage(searchParams.get('page'))
    const limit = normalizeDokkaiLimit(searchParams.get('limit'))
    const kind = (searchParams.get('kind') ?? 'all').trim() || 'all'
    const q = (searchParams.get('q') ?? '').trim()
    const status = normalizeDokkaiStatus(searchParams.get('status'))
    const doneRaw = searchParams.get('doneIds') ?? ''
    const doneIds = doneRaw
      ? doneRaw
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      : []

    const allKanjiMap = await getAllKanjiReferenceMap()
    const result = await queryDokkaiPassages(
      { page, limit, kind, q, status, doneIds },
      allKanjiMap
    )

    return NextResponse.json(result)
  } catch (error) {
    console.error('[api/exercises/dokkai] Failed to query dokkai passages:', error)
    return NextResponse.json(
      { error: 'Failed to load dokkai passages' },
      { status: 500 }
    )
  }
}
