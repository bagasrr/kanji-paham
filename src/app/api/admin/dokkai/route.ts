import { NextRequest, NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { Prisma } from '@prisma/client'
import { requireStaff } from '@/lib/admin'
import { prisma } from '@/lib/prisma'
import { normalizeDokkaiLimit, normalizeDokkaiPage } from '@/lib/types'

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

export async function GET(request: NextRequest) {
  const { error } = await requireStaff()
  if (error) return error

  const { searchParams } = new URL(request.url)
  const kind = (searchParams.get('kind') ?? 'all').trim()
  const q = (searchParams.get('q') ?? '').trim()
  const page = normalizeDokkaiPage(searchParams.get('page'))
  const limit = normalizeDokkaiLimit(searchParams.get('limit'))

  const where = {
    ...(kind !== 'all' ? { kind } : {}),
    ...(q
      ? {
          OR: [
            { id: { contains: q, mode: 'insensitive' as const } },
            { title: { contains: q, mode: 'insensitive' as const } },
            { text: { contains: q } },
          ],
        }
      : {}),
  }

  const [passages, total] = await Promise.all([
    prisma.dokkaiPassage.findMany({
      where,
      include: { questions: { orderBy: { orderIdx: 'asc' } } },
      orderBy: { id: 'asc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.dokkaiPassage.count({ where }),
  ])

  return NextResponse.json({
    passages,
    total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  })
}

export async function POST(request: NextRequest) {
  const { error } = await requireStaff()
  if (error) return error

  const body = (await request.json()) as {
    id?: string
    kind?: string
    title?: string
    title_id?: string | null
    text?: string
    en?: string
    translation_id?: string | null
    audioUrl?: string | null
    questions?: QuestionInput[]
  }

  const id = (body.id ?? '').trim()
  const title = (body.title ?? '').trim()
  const text = (body.text ?? '').trim()
  if (!id || !title || !text) {
    return NextResponse.json({ error: 'ID, judul, dan teks bacaan wajib diisi' }, { status: 400 })
  }

  const exists = await prisma.dokkaiPassage.findUnique({ where: { id } })
  if (exists) {
    return NextResponse.json({ error: 'ID bacaan sudah ada' }, { status: 409 })
  }

  const passage = await prisma.dokkaiPassage.create({
    data: {
      id,
      kind: (body.kind ?? 'short').trim() || 'short',
      title,
      title_id: body.title_id?.trim() || null,
      text,
      en: (body.en ?? '').trim(),
      translation_id: body.translation_id?.trim() || null,
      audioUrl: body.audioUrl?.trim() || null,
      questions: {
        create: (body.questions ?? []).map((q, idx) => ({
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
      },
    },
    include: { questions: { orderBy: { orderIdx: 'asc' } } },
  })

  revalidateTag('dokkai', { expire: 0 })
  return NextResponse.json({ passage }, { status: 201 })
}
