import { NextRequest, NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { Prisma } from '@prisma/client'
import { requireStaff } from '@/lib/admin'
import { prisma } from '@/lib/prisma'
import { resolveLevelAndSubLevel } from '@/lib/kanji'

export const dynamic = 'force-dynamic'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ character: string }> }
) {
  const { error } = await requireStaff()
  if (error) return error

  const { character } = await params
  const decoded = decodeURIComponent(character)

  const kanji = await prisma.kanji.findUnique({
    where: { character: decoded },
    include: { vocab: { orderBy: { id: 'asc' } } },
  })

  if (!kanji) {
    return NextResponse.json({ error: 'Kanji tidak ditemukan' }, { status: 404 })
  }

  return NextResponse.json({ kanji })
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ character: string }> }
) {
  const { error } = await requireStaff()
  if (error) return error

  const { character } = await params
  const decoded = decodeURIComponent(character)

  const body = (await request.json()) as {
    strokes?: number
    jlpt?: number
    subLevel?: number
    levelId?: number
    subLevelId?: number
    meanings?: string[]
    meanings_id?: string[]
    readings_on?: string[]
    readings_kun?: string[]
    keyword?: string | null
    keyword_id?: string | null
    mnemonic?: string | null
    mnemonic_id?: string | null
    components?: string[]
    radicals?: string[]
    soundHooks?: Prisma.InputJsonValue | null
  }

  let levelFields: { jlpt: number; subLevel: number; levelId: number; subLevelId: number } | undefined
  if (
    body.subLevelId !== undefined ||
    body.levelId !== undefined ||
    body.jlpt !== undefined ||
    body.subLevel !== undefined
  ) {
    const existing = await prisma.kanji.findUnique({
      where: { character: decoded },
      select: { jlpt: true, subLevel: true, levelId: true },
    })
    if (!existing) {
      return NextResponse.json({ error: 'Kanji tidak ditemukan' }, { status: 404 })
    }
    levelFields = await resolveLevelAndSubLevel({
      levelId: body.levelId ?? existing.levelId,
      subLevelId: body.subLevelId,
      jlpt: body.jlpt ?? existing.jlpt,
      subLevel: body.subLevel ?? existing.subLevel,
    })
  }

  const updated = await prisma.kanji.update({
    where: { character: decoded },
    data: {
      ...(body.strokes !== undefined ? { strokes: Number(body.strokes) } : {}),
      ...(levelFields ?? {}),
      ...(body.meanings !== undefined ? { meanings: body.meanings } : {}),
      ...(body.meanings_id !== undefined ? { meanings_id: body.meanings_id } : {}),
      ...(body.readings_on !== undefined ? { readings_on: body.readings_on } : {}),
      ...(body.readings_kun !== undefined ? { readings_kun: body.readings_kun } : {}),
      ...(body.keyword !== undefined ? { keyword: body.keyword?.trim() || null } : {}),
      ...(body.keyword_id !== undefined ? { keyword_id: body.keyword_id?.trim() || null } : {}),
      ...(body.mnemonic !== undefined ? { mnemonic: body.mnemonic?.trim() || null } : {}),
      ...(body.mnemonic_id !== undefined ? { mnemonic_id: body.mnemonic_id?.trim() || null } : {}),
      ...(body.components !== undefined ? { components: body.components } : {}),
      ...(body.radicals !== undefined ? { radicals: body.radicals } : {}),
      ...(body.soundHooks !== undefined
        ? { soundHooks: body.soundHooks === null ? Prisma.DbNull : body.soundHooks }
        : {}),
    },
  })

  revalidateTag('kanji', { expire: 0 })
  revalidateTag('levels', { expire: 0 })
  return NextResponse.json({ kanji: updated })
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ character: string }> }
) {
  const { error } = await requireStaff()
  if (error) return error

  const { character } = await params
  const decoded = decodeURIComponent(character)

  await prisma.kanji.delete({ where: { character: decoded } })
  revalidateTag('kanji', { expire: 0 })
  revalidateTag('levels', { expire: 0 })
  return NextResponse.json({ success: true })
}
