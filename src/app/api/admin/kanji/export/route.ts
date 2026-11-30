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
  const onlyIncomplete = searchParams.get('onlyIncomplete') === 'true'
  const countOnly = searchParams.get('countOnly') === '1'

  const parsedJlpt = levelParam !== 'all' ? parseInt(levelParam, 10) : NaN
  const jlpt = parsedJlpt >= 1 && parsedJlpt <= 5 ? parsedJlpt : undefined

  // Sub-level range (only meaningful within a single JLPT level). `subLevel` kept for backward compat.
  const toSub = (v: string | null) => {
    const n = v ? parseInt(v, 10) : NaN
    return n >= 1 ? n : undefined
  }
  const single = toSub(searchParams.get('subLevel'))
  let subFrom = jlpt ? toSub(searchParams.get('subLevelFrom')) ?? single : undefined
  let subTo = jlpt ? toSub(searchParams.get('subLevelTo')) ?? single : undefined
  if (subFrom && subTo && subFrom > subTo) [subFrom, subTo] = [subTo, subFrom]

  const subLevelFilter =
    subFrom || subTo
      ? { subLevel: { ...(subFrom ? { gte: subFrom } : {}), ...(subTo ? { lte: subTo } : {}) } }
      : {}

  const rows = await prisma.kanji.findMany({
    where: {
      ...(jlpt ? { jlpt } : {}),
      ...subLevelFilter,
    },
    include: {
      vocab: { orderBy: { id: 'asc' } },
    },
    orderBy: [{ jlpt: 'desc' }, { subLevel: 'asc' }, { freq: 'asc' }, { character: 'asc' }],
  })

  const records = rows.map(toKanjiCsvRecord)
  const filtered = onlyIncomplete ? records.filter(isKanjiRecordIncomplete) : records

  if (countOnly) {
    const available = jlpt
      ? await prisma.kanji.findMany({
          where: { jlpt },
          distinct: ['subLevel'],
          select: { subLevel: true },
          orderBy: { subLevel: 'asc' },
        })
      : []
    return NextResponse.json({
      totalMatched: filtered.length,
      totalInScope: records.length,
      availableSubLevels: available.map((r) => r.subLevel),
    })
  }

  const csv = serializeKanjiCsv(filtered)
  const levelSlug = jlpt ? `n${jlpt}` : 'all'
  const subSlug =
    subFrom || subTo
      ? subFrom === subTo
        ? `-sub${subFrom}`
        : `-sub${subFrom ?? 1}-${subTo ?? 'end'}`
      : ''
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
