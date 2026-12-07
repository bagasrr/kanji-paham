import { NextRequest, NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { requireStaff } from '@/lib/admin'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  const { error } = await requireStaff()
  if (error) return error

  const body = (await request.json()) as {
    levelId?: number
    number?: number
    title?: string
    title_id?: string | null
    description?: string | null
    description_id?: string | null
    sortOrder?: number
  }

  const levelId = Number(body.levelId)
  if (!Number.isInteger(levelId) || levelId < 1 || levelId > 5) {
    return NextResponse.json({ error: 'Level tidak valid' }, { status: 400 })
  }

  let number = body.number !== undefined ? Number(body.number) : NaN
  if (!Number.isInteger(number) || number < 1) {
    const maxRow = await prisma.subLevel.aggregate({
      where: { levelId },
      _max: { number: true },
    })
    number = (maxRow._max.number ?? 0) + 1
  }

  const existing = await prisma.subLevel.findUnique({
    where: { levelId_number: { levelId, number } },
  })
  if (existing) {
    return NextResponse.json(
      { error: `Sub-Level #${number} sudah ada pada N${levelId}` },
      { status: 409 }
    )
  }

  const title = (body.title ?? '').trim() || `Part ${number}`
  const title_id = body.title_id?.trim() || `Bagian ${number}`

  const created = await prisma.subLevel.create({
    data: {
      levelId,
      number,
      title,
      title_id,
      description: body.description?.trim() || null,
      description_id: body.description_id?.trim() || null,
      sortOrder: body.sortOrder !== undefined ? Number(body.sortOrder) : number,
    },
  })

  revalidateTag('kanji', { expire: 0 })
  revalidateTag('levels', { expire: 0 })
  return NextResponse.json({ subLevel: created }, { status: 201 })
}
