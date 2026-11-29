import { NextRequest } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

/** Re-own anonymous attempts to the logged-in user. Anonymous callers get `{ loggedIn: false }`. */
export async function POST(request: NextRequest) {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return Response.json({ loggedIn: false, claimed: 0 })

  const body = (await request.json().catch(() => ({}))) as { guestId?: unknown }
  if (typeof body.guestId !== 'string' || !UUID_RE.test(body.guestId)) {
    return Response.json({ error: 'Invalid guestId' }, { status: 400 })
  }

  const { count } = await prisma.quizAttempt.updateMany({
    where: { guestId: body.guestId },
    data: { userId, guestId: null },
  })
  return Response.json({ loggedIn: true, claimed: count })
}
