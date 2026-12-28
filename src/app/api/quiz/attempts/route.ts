import { NextRequest } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import type { QuizSource } from '@/lib/quiz-history'

export const dynamic = 'force-dynamic'

const SOURCES: readonly QuizSource[] = ['KANJI_SUBLEVEL', 'JLPT_SIM', 'VOCAB_EXAM', 'DOKKAI', 'KANA_EXAM']
const MAX_ANSWERS = 100
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

const str = (v: unknown, max: number): string | undefined =>
  typeof v === 'string' && v.length > 0 ? v.slice(0, max) : undefined
const int = (v: unknown): number | undefined =>
  typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < 1_000_000_000 ? v : undefined

/**
 * Public on purpose: guests are recorded under `guestId` (UUID) and claimed after login.
 * Logged-in users are recorded under their user id (and any pending guest attempts are claimed).
 */
export async function POST(request: NextRequest) {
  const session = await auth()
  const userId = session?.user?.id ?? null

  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const guestId = typeof body.guestId === 'string' && UUID_RE.test(body.guestId) ? body.guestId : null
  if (!userId && !guestId) {
    return Response.json({ error: 'guestId required for anonymous attempts' }, { status: 400 })
  }

  const source = body.source as QuizSource
  if (!SOURCES.includes(source)) {
    return Response.json({ error: 'Invalid source' }, { status: 400 })
  }

  const rawAnswers = Array.isArray(body.answers) ? body.answers : []
  if (rawAnswers.length === 0 || rawAnswers.length > MAX_ANSWERS) {
    return Response.json({ error: `answers must contain 1-${MAX_ANSWERS} items` }, { status: 400 })
  }

  const answers = []
  for (let i = 0; i < rawAnswers.length; i++) {
    const a = rawAnswers[i] as Record<string, unknown>
    const itemKey = str(a.itemKey, 100)
    const prompt = str(a.prompt, 600)
    const correctText = str(a.correctText, 300)
    const correctIndex = int(a.correctIndex)
    if (!itemKey || !prompt || !correctText || correctIndex === undefined || typeof a.isCorrect !== 'boolean') {
      return Response.json({ error: `Invalid answer at index ${i}` }, { status: 400 })
    }
    answers.push({
      orderIdx: i,
      itemKey,
      category: str(a.category, 60),
      prompt,
      selectedText: str(a.selectedText, 300),
      correctText,
      selectedIndex: int(a.selectedIndex),
      correctIndex,
      isCorrect: a.isCorrect,
      timeMs: int(a.timeMs),
    })
  }

  const score = answers.filter((a) => a.isCorrect).length

  const attempt = await prisma.quizAttempt.create({
    data: {
      userId,
      guestId: userId ? null : guestId,
      source,
      mode: str(body.mode, 40),
      level: int(body.level),
      subLevel: int(body.subLevel),
      refId: str(body.refId, 100),
      score,
      total: answers.length,
      durationMs: int(body.durationMs),
      answers: { create: answers },
    },
    select: { id: true, score: true, total: true },
  })

  if (userId && guestId) {
    await prisma.quizAttempt.updateMany({
      where: { guestId },
      data: { userId, guestId: null },
    })
  }

  return Response.json({ attempt }, { status: 201 })
}
