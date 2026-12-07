import { NextRequest, NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { requireStaff } from '@/lib/admin'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { error } = await requireStaff()
  if (error) return error

  const { id: rawId } = await params
  const id = parseInt(rawId, 10)
  if (!Number.isInteger(id) || id < 1) {
    return NextResponse.json({ error: 'ID Level tidak valid' }, { status: 400 })
  }

  const body = (await request.json()) as {
    label?: string
    title?: string
    title_id?: string | null
    description?: string | null
    description_id?: string | null
    sortOrder?: number
  }

  const updated = await prisma.level.update({
    where: { id },
    data: {
      ...(body.label !== undefined ? { label: body.label.trim() } : {}),
      ...(body.title !== undefined ? { title: body.title.trim() } : {}),
      ...(body.title_id !== undefined ? { title_id: body.title_id?.trim() || null } : {}),
      ...(body.description !== undefined ? { description: body.description?.trim() || null } : {}),
      ...(body.description_id !== undefined
        ? { description_id: body.description_id?.trim() || null }
        : {}),
      ...(body.sortOrder !== undefined ? { sortOrder: Number(body.sortOrder) } : {}),
    },
  })

  revalidateTag('kanji', { expire: 0 })
  revalidateTag('levels', { expire: 0 })
  return NextResponse.json({ level: updated })
}
