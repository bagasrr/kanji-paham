import { NextRequest, NextResponse } from 'next/server'
import { requireStaff } from '@/lib/admin'
import { prisma } from '@/lib/prisma'
import { toKanjiCsvRecord } from '@/lib/kanji'
import { isKanjiRecordIncomplete, serializeKanjiCsv } from '@/lib/kanji-csv'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const { error } = await requireStaff()
  if (error) return error

  const { searchParams } = new URL(request.url)
  const levelParam = (searchParams.get('level') ?? 'all').trim()
  const subLevelRaw = searchParams.get('subLevel')
  const onlyIncomplete = searchParams.get('onlyIncomplete') === 'true'
  const countOnly = searchParams.get('countOnly') === '1'

  const jlpt = levelParam !== 'all' ? parseInt(levelParam, 10) : undefined
  const subLevel = subLevelRaw ? parseInt(subLevelRaw, 10) : undefined

  const rows = await prisma.kanji.findMany({
    where: {
      ...(jlpt && jlpt >= 1 && jlpt <= 5 ? { jlpt } : {}),
      ...(subLevel && subLevel >= 1 ? { subLevel } : {}),
    },
    include: {
      vocab: { orderBy: { id: 'asc' } },
    },
    orderBy: [{ jlpt: 'desc' }, { subLevel: 'asc' }, { freq: 'asc' }, { character: 'asc' }],
  })

  const records = rows.map(toKanjiCsvRecord)
  const filtered = onlyIncomplete ? records.filter(isKanjiRecordIncomplete) : records

  if (countOnly) {
    return NextResponse.json({
      totalMatched: filtered.length,
      totalInScope: records.length,
    })
  }

  const csv = serializeKanjiCsv(filtered)
  const levelSlug = jlpt && jlpt >= 1 && jlpt <= 5 ? `n${jlpt}` : 'all'
  const subSlug = subLevel && subLevel >= 1 ? `-sub${subLevel}` : ''
  const filterSlug = onlyIncomplete ? '-incomplete' : ''
  const filename = `kanji-${levelSlug}${subSlug}${filterSlug}.csv`

  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control': 'no-store',
    },
  })
}
