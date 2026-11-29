import { unstable_cache } from 'next/cache'
import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

/**
 * Guard admin/sensei API routes consistently without duplicating session checks.
 */
export async function requireStaff(adminOnly = false) {
  const session = await auth()
  if (!session?.user?.id) {
    return { error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }) }
  }

  const role = session.user.role
  if (adminOnly && role !== 'ADMIN') {
    return { error: NextResponse.json({ error: 'Forbidden' }, { status: 403 }) }
  }

  if (!adminOnly && role !== 'ADMIN' && role !== 'SENSEI') {
    return { error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }) }
  }

  return { session }
}

/**
 * Cached overview counts for `/dashboard` invalidated automatically when content mutates.
 */
export const getAdminDashboardCounts = unstable_cache(
  async () => {
    const [totalKanji, totalVocab, totalDokkai, totalVocabExam, totalQuestions] =
      await Promise.all([
        prisma.kanji.count(),
        prisma.vocab.count(),
        prisma.dokkaiPassage.count(),
        prisma.vocabExamQuestion.count(),
        prisma.customQuestion.count(),
      ])
    return { totalKanji, totalVocab, totalDokkai, totalVocabExam, totalQuestions }
  },
  ['admin-dashboard-counts'],
  { tags: ['admin-stats', 'kanji', 'dokkai', 'vocab-exam'], revalidate: 300 }
)

/**
 * Cached count of pending Sensei applications for Admin dashboard.
 */
export const getPendingApplicationsCount = unstable_cache(
  async () => prisma.teacherApplication.count({ where: { status: 'PENDING' } }),
  ['admin-pending-apps-count'],
  { tags: ['admin-apps'], revalidate: 300 }
)
