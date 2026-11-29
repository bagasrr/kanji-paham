import { NextRequest, NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { Prisma } from '@prisma/client'
import { requireStaff } from '@/lib/admin'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { error } = await requireStaff()
  if (error) return error

  const { id } = await params
  const body = (await request.json()) as {
    targetWord?: string
    mode?: string
    prompt?: string
    options?: string[]
    optsEn?: string[]
    opts_id?: string[]
    answer?: number
    why?: string | null
    why_id?: string | null
    en?: string | null
    translation_id?: string | null
    audioUrl?: string | null
    wrong?: Prisma.InputJsonValue | null
    wrong_id?: Prisma.InputJsonValue | null
  }

  const updated = await prisma.vocabExamQuestion.update({
    where: { id },
    data: {
      ...(body.targetWord !== undefined ? { targetWord: body.targetWord.trim() } : {}),
      ...(body.mode !== undefined ? { mode: body.mode === 'usage' ? 'usage' : 'para' } : {}),
      ...(body.prompt !== undefined ? { prompt: body.prompt.trim() } : {}),
      ...(body.options !== undefined ? { options: body.options } : {}),
      ...(body.optsEn !== undefined ? { optsEn: body.optsEn } : {}),
      ...(body.opts_id !== undefined ? { opts_id: body.opts_id } : {}),
      ...(body.answer !== undefined ? { answer: Number(body.answer) } : {}),
      ...(body.why !== undefined ? { why: body.why?.trim() || null } : {}),
      ...(body.why_id !== undefined ? { why_id: body.why_id?.trim() || null } : {}),
      ...(body.en !== undefined ? { en: body.en?.trim() || null } : {}),
      ...(body.translation_id !== undefined ? { translation_id: body.translation_id?.trim() || null } : {}),
      ...(body.audioUrl !== undefined ? { audioUrl: body.audioUrl?.trim() || null } : {}),
      ...(body.wrong !== undefined
        ? { wrong: body.wrong === null ? Prisma.DbNull : body.wrong }
        : {}),
      ...(body.wrong_id !== undefined
        ? { wrong_id: body.wrong_id === null ? Prisma.DbNull : body.wrong_id }
        : {}),
    },
  })

  revalidateTag('vocab-exam', { expire: 0 })
  return NextResponse.json({ question: updated })
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { error } = await requireStaff()
  if (error) return error

  const { id } = await params
  await prisma.vocabExamQuestion.delete({ where: { id } })
  revalidateTag('vocab-exam', { expire: 0 })
  return NextResponse.json({ success: true })
}
