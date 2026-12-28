import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { KanaQuizClient, type KanaAttemptSummary } from '@/components/KanaQuizClient'
import type { KanaEntry } from '@/lib/types'

export const dynamic = 'force-dynamic'

export default async function KanaQuizPage() {
  const data = await import('@/data/kana/kana.json').then((m) => m.default as KanaEntry[])
  const session = await auth()
  const userId = session?.user?.id ?? null

  let initialDbAttempts: KanaAttemptSummary[] = []
  if (userId) {
    try {
      const rows = await prisma.quizAttempt.findMany({
        where: { userId, source: 'KANA_EXAM' },
        orderBy: { createdAt: 'desc' },
        take: 10,
        select: {
          id: true,
          mode: true,
          refId: true,
          score: true,
          total: true,
          createdAt: true,
        },
      })
      initialDbAttempts = rows.map((r) => ({
        ...r,
        createdAt: r.createdAt.toISOString(),
      }))
    } catch {
      initialDbAttempts = []
    }
  }

  return <KanaQuizClient data={data} isLoggedIn={Boolean(userId)} initialDbAttempts={initialDbAttempts} />
}
