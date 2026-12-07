import { NextRequest, NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { requireStaff } from '@/lib/admin'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { error } = await requireStaff()
  if (error) return error

  const { id: rawId } = await params
  const id = parseInt(rawId, 10)
  if (!Number.isInteger(id) || id < 1) {
    return NextResponse.json({ error: 'ID Sub-Level tidak valid' }, { status: 400 })
  }

  const subLevel = await prisma.subLevel.findUnique({
    where: { id },
    include: {
      kanjis: {
        select: {
          character: true,
          jlpt: true,
          subLevel: true,
          freq: true,
          strokes: true,
          meanings: true,
          meanings_id: true,
          keyword: true,
          keyword_id: true,
        },
        orderBy: [{ freq: 'asc' }, { character: 'asc' }],
      },
    },
  })

  if (!subLevel) {
    return NextResponse.json({ error: 'Sub-Level tidak ditemukan' }, { status: 404 })
  }

  return NextResponse.json({ subLevel })
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { error } = await requireStaff()
  if (error) return error

  const { id: rawId } = await params
  const id = parseInt(rawId, 10)
  if (!Number.isInteger(id) || id < 1) {
    return NextResponse.json({ error: 'ID Sub-Level tidak valid' }, { status: 400 })
  }

  const current = await prisma.subLevel.findUnique({ where: { id } })
  if (!current) {
    return NextResponse.json({ error: 'Sub-Level tidak ditemukan' }, { status: 404 })
  }

  const body = (await request.json()) as {
    number?: number
    title?: string
    title_id?: string | null
    description?: string | null
    description_id?: string | null
    sortOrder?: number
  }

  const nextNumber =
    body.number !== undefined ? Math.max(1, Math.trunc(Number(body.number)) || 1) : current.number

  if (nextNumber !== current.number) {
    const conflict = await prisma.subLevel.findUnique({
      where: { levelId_number: { levelId: current.levelId, number: nextNumber } },
    })
    if (conflict) {
      return NextResponse.json(
        { error: `Sub-Level #${nextNumber} sudah digunakan pada N${current.levelId}` },
        { status: 409 }
      )
    }
  }

  const updated = await prisma.subLevel.update({
    where: { id },
    data: {
      number: nextNumber,
      ...(body.title !== undefined ? { title: body.title.trim() || `Part ${nextNumber}` } : {}),
      ...(body.title_id !== undefined ? { title_id: body.title_id?.trim() || null } : {}),
      ...(body.description !== undefined ? { description: body.description?.trim() || null } : {}),
      ...(body.description_id !== undefined
        ? { description_id: body.description_id?.trim() || null }
        : {}),
      ...(body.sortOrder !== undefined ? { sortOrder: Number(body.sortOrder) } : {}),
    },
  })

  if (nextNumber !== current.number) {
    await prisma.kanji.updateMany({
      where: { subLevelId: id },
      data: { subLevel: nextNumber },
    })
  }

  revalidateTag('kanji', { expire: 0 })
  revalidateTag('levels', { expire: 0 })
  return NextResponse.json({ subLevel: updated })
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { error } = await requireStaff()
  if (error) return error

  const { id: rawId } = await params
  const id = parseInt(rawId, 10)
  if (!Number.isInteger(id) || id < 1) {
    return NextResponse.json({ error: 'ID Sub-Level tidak valid' }, { status: 400 })
  }

  const kanjiCount = await prisma.kanji.count({ where: { subLevelId: id } })
  if (kanjiCount > 0) {
    return NextResponse.json(
      {
        error: `Sub-Level ini masih memiliki ${kanjiCount} kanji. Pindahkan kanji terlebih dahulu sebelum menghapus.`,
      },
      { status: 409 }
    )
  }

  await prisma.subLevel.delete({ where: { id } })
  revalidateTag('kanji', { expire: 0 })
  revalidateTag('levels', { expire: 0 })
  return NextResponse.json({ success: true })
}
