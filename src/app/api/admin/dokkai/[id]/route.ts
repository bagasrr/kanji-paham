import { NextRequest, NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { Prisma } from '@prisma/client'
import { requireStaff } from '@/lib/admin'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

interface QuestionInput {
  orderIdx: number
  prompt: string
  options: string[]
  optsEn?: string[]
  opts_id?: string[]
  answer: number
  why?: string | null
  why_id?: string | null
  wrong?: Prisma.InputJsonValue | null
  wrong_id?: Prisma.InputJsonValue | null
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { error } = await requireStaff()
  if (error) return error

  const { id } = await params
  const decoded = decodeURIComponent(id)

  const body = (await request.json()) as {
    kind?: string
    title?: string
    title_id?: string | null
    text?: string
    en?: string
    translation_id?: string | null
    audioUrl?: string | null
    questions?: QuestionInput[]
  }

  const updated = await prisma.$transaction(async (tx) => {
    await tx.dokkaiPassage.update({
      where: { id: decoded },
      data: {
        ...(body.kind !== undefined ? { kind: body.kind.trim() } : {}),
        ...(body.title !== undefined ? { title: body.title.trim() } : {}),
        ...(body.title_id !== undefined ? { title_id: body.title_id?.trim() || null } : {}),
        ...(body.text !== undefined ? { text: body.text.trim() } : {}),
        ...(body.en !== undefined ? { en: body.en.trim() } : {}),
        ...(body.translation_id !== undefined ? { translation_id: body.translation_id?.trim() || null } : {}),
        ...(body.audioUrl !== undefined ? { audioUrl: body.audioUrl?.trim() || null } : {}),
      },
    })

    if (body.questions !== undefined) {
      await tx.dokkaiQuestion.deleteMany({ where: { passageId: decoded } })
      if (body.questions.length > 0) {
        await tx.dokkaiQuestion.createMany({
          data: body.questions.map((q, idx) => ({
            passageId: decoded,
            orderIdx: q.orderIdx ?? idx,
            prompt: q.prompt.trim(),
            options: q.options,
            optsEn: q.optsEn ?? [],
            opts_id: q.opts_id ?? [],
            answer: Number(q.answer) || 0,
            why: q.why?.trim() || null,
            why_id: q.why_id?.trim() || null,
            wrong: q.wrong ?? Prisma.DbNull,
            wrong_id: q.wrong_id ?? Prisma.DbNull,
          })),
        })
      }
    }

    return tx.dokkaiPassage.findUnique({
      where: { id: decoded },
      include: { questions: { orderBy: { orderIdx: 'asc' } } },
    })
  })

  revalidateTag('dokkai', { expire: 0 })
  return NextResponse.json({ passage: updated })
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { error } = await requireStaff()
  if (error) return error

  const { id } = await params
  await prisma.dokkaiPassage.delete({ where: { id: decodeURIComponent(id) } })
  revalidateTag('dokkai', { expire: 0 })
  return NextResponse.json({ success: true })
}
