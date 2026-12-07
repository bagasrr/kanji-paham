import { NextRequest, NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { kanjiToSvgFilename, resolveLevelAndSubLevel } from '@/lib/kanji'
import { normalizeDokkaiLimit, normalizeDokkaiPage } from '@/lib/types'

export const dynamic = 'force-dynamic'

function isStaff(role?: string) {
  return role === 'ADMIN' || role === 'SENSEI'
}

export async function GET(request: NextRequest) {
  const session = await auth()
  if (!session?.user?.id || !isStaff(session.user.role)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const levelParam = searchParams.get('level')
  const subLevelIdParam = searchParams.get('subLevelId')
  const q = (searchParams.get('q') ?? '').trim()
  const page = normalizeDokkaiPage(searchParams.get('page'))
  const limit = normalizeDokkaiLimit(searchParams.get('limit'))

  const jlpt = levelParam && levelParam !== 'all' ? parseInt(levelParam, 10) : undefined
  const subLevelId = subLevelIdParam && subLevelIdParam !== 'all' ? parseInt(subLevelIdParam, 10) : undefined

  const where = {
    ...(jlpt && jlpt >= 1 && jlpt <= 5 ? { jlpt } : {}),
    ...(subLevelId && subLevelId > 0 ? { subLevelId } : {}),
    ...(q
      ? {
          OR: [
            { character: { contains: q } },
            { keyword: { contains: q, mode: 'insensitive' as const } },
            { keyword_id: { contains: q, mode: 'insensitive' as const } },
            { meanings: { has: q } },
            { meanings_id: { has: q } },
          ],
        }
      : {}),
  }

  const [kanjis, total] = await Promise.all([
    prisma.kanji.findMany({
      where,
      include: {
        subLevelRef: { select: { id: true, number: true, title: true, title_id: true } },
      },
      orderBy: [{ jlpt: 'desc' }, { subLevel: 'asc' }, { freq: 'asc' }],
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.kanji.count({ where }),
  ])

  return NextResponse.json({
    kanjis,
    total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  })
}

export async function POST(request: NextRequest) {
  const session = await auth()
  if (!session?.user?.id || !isStaff(session.user.role)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = (await request.json()) as {
    character?: string
    strokes?: number
    jlpt?: number
    subLevel?: number
    levelId?: number
    subLevelId?: number
    meanings?: string[]
    meanings_id?: string[]
    readings_on?: string[]
    readings_kun?: string[]
    keyword?: string
    keyword_id?: string
    mnemonic?: string
    mnemonic_id?: string
  }

  const character = (body.character ?? '').trim()
  if (!character) {
    return NextResponse.json({ error: 'Karakter kanji wajib diisi' }, { status: 400 })
  }

  const exists = await prisma.kanji.findUnique({ where: { character } })
  if (exists) {
    return NextResponse.json({ error: 'Kanji sudah terdaftar di database' }, { status: 409 })
  }

  const resolved = await resolveLevelAndSubLevel({
    levelId: body.levelId,
    subLevelId: body.subLevelId,
    jlpt: body.jlpt,
    subLevel: body.subLevel,
  })

  const created = await prisma.kanji.create({
    data: {
      character,
      strokes: Number(body.strokes) || 1,
      jlpt: resolved.jlpt,
      subLevel: resolved.subLevel,
      levelId: resolved.levelId,
      subLevelId: resolved.subLevelId,
      meanings: body.meanings ?? [],
      meanings_id: body.meanings_id ?? [],
      readings_on: body.readings_on ?? [],
      readings_kun: body.readings_kun ?? [],
      keyword: body.keyword?.trim() || null,
      keyword_id: body.keyword_id?.trim() || null,
      mnemonic: body.mnemonic?.trim() || null,
      mnemonic_id: body.mnemonic_id?.trim() || null,
      svgFile: kanjiToSvgFilename(character),
    },
  })

  revalidateTag('kanji', { expire: 0 })
  revalidateTag('levels', { expire: 0 })
  return NextResponse.json({ kanji: created }, { status: 201 })
}
