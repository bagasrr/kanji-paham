import { NextRequest, NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { requireStaff } from '@/lib/admin'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  const { error } = await requireStaff()
  if (error) return error

  const body = (await request.json()) as {
    characters?: string[]
    targetSubLevelId?: number
  }

  const characters = Array.isArray(body.characters)
    ? Array.from(new Set(body.characters.map((c) => c.trim()).filter(Boolean)))
    : []
  const targetSubLevelId = Number(body.targetSubLevelId)

  if (characters.length === 0) {
    return NextResponse.json({ error: 'Pilih minimal 1 kanji untuk dipindahkan' }, { status: 400 })
  }
  if (!Number.isInteger(targetSubLevelId) || targetSubLevelId < 1) {
    return NextResponse.json({ error: 'Sub-Level tujuan tidak valid' }, { status: 400 })
  }

  const target = await prisma.subLevel.findUnique({
    where: { id: targetSubLevelId },
    select: { id: true, levelId: true, number: true },
  })
  if (!target) {
    return NextResponse.json({ error: 'Sub-Level tujuan tidak ditemukan' }, { status: 404 })
  }

  const result = await prisma.kanji.updateMany({
    where: { character: { in: characters } },
    data: {
      levelId: target.levelId,
      subLevelId: target.id,
      jlpt: target.levelId,
      subLevel: target.number,
    },
  })

  revalidateTag('kanji', { expire: 0 })
  revalidateTag('levels', { expire: 0 })
  return NextResponse.json({
    updatedCount: result.count,
    targetLevelId: target.levelId,
    targetSubLevelId: target.id,
    targetSubNumber: target.number,
  })
}
