import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import {
  getUserDoneDokkaiIds,
  normalizeDokkaiLimit,
  normalizeDokkaiPage,
  normalizeDokkaiStatus,
  queryDokkaiPassages,
} from '@/lib/exercises'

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
    const clientDoneIds = doneRaw
      ? doneRaw
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      : []

    const session = await auth()
    const dbDoneIds = await getUserDoneDokkaiIds(session?.user?.id)
    const doneIds = Array.from(new Set([...clientDoneIds, ...dbDoneIds]))

    const result = await queryDokkaiPassages({
      page,
      limit,
      kind,
      q,
      status,
      doneIds,
    })

    return NextResponse.json(result)
  } catch (error) {
    console.error('[api/exercises/dokkai] Failed to query dokkai passages:', error)
    return NextResponse.json(
      { error: 'Failed to load dokkai passages' },
      { status: 500 }
    )
  }
}
