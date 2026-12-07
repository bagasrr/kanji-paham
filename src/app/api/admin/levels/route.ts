import { NextRequest, NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { requireStaff } from '@/lib/admin'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function GET() {
  const { error } = await requireStaff()
  if (error) return error

  const levels = await prisma.level.findMany({
    orderBy: [{ sortOrder: 'asc' }, { id: 'desc' }],
    include: {
      _count: { select: { kanjis: true, subLevels: true } },
      subLevels: {
        orderBy: [{ sortOrder: 'asc' }, { number: 'asc' }],
        include: { _count: { select: { kanjis: true } } },
      },
    },
  })

  return NextResponse.json({ levels })
}

export async function POST(request: NextRequest) {
  const { error } = await requireStaff()
  if (error) return error

  const body = (await request.json()) as {
    id?: number
    label?: string
    title?: string
    title_id?: string | null
    description?: string | null
    description_id?: string | null
    sortOrder?: number
  }

  const id = Number(body.id)
  if (!Number.isInteger(id) || id < 1 || id > 5) {
    return NextResponse.json({ error: 'ID Level harus 1–5 (N1–N5)' }, { status: 400 })
  }

  const label = (body.label ?? `N${id}`).trim()
  const title = (body.title ?? '').trim() || label

  const level = await prisma.level.upsert({
    where: { id },
    update: {
      label,
      title,
      title_id: body.title_id?.trim() || null,
      description: body.description?.trim() || null,
      description_id: body.description_id?.trim() || null,
      ...(body.sortOrder !== undefined ? { sortOrder: Number(body.sortOrder) } : {}),
    },
    create: {
      id,
      label,
      title,
      title_id: body.title_id?.trim() || null,
      description: body.description?.trim() || null,
      description_id: body.description_id?.trim() || null,
      sortOrder: body.sortOrder !== undefined ? Number(body.sortOrder) : 6 - id,
    },
  })

  revalidateTag('kanji', { expire: 0 })
  revalidateTag('levels', { expire: 0 })
  return NextResponse.json({ level }, { status: 201 })
}
