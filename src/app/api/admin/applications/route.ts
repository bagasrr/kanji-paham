import { NextRequest, NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { normalizeDokkaiLimit, normalizeDokkaiPage } from '@/lib/types'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  const session = await auth()
  if (!session?.user?.id || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const { searchParams } = new URL(request.url)
  const page = normalizeDokkaiPage(searchParams.get('page'))
  const limit = normalizeDokkaiLimit(searchParams.get('limit'))

  const [applications, total] = await Promise.all([
    prisma.teacherApplication.findMany({
      include: {
        user: { select: { id: true, name: true, email: true, role: true } },
      },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.teacherApplication.count(),
  ])

  return NextResponse.json({
    applications,
    total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  })
}

export async function PATCH(request: NextRequest) {
  const session = await auth()
  if (!session?.user?.id || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const body = (await request.json()) as {
    id?: string
    status?: 'APPROVED' | 'REJECTED'
  }

  if (!body.id || (body.status !== 'APPROVED' && body.status !== 'REJECTED')) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 })
  }

  const app = await prisma.teacherApplication.update({
    where: { id: body.id },
    data: { status: body.status },
  })

  if (body.status === 'APPROVED') {
    await prisma.user.update({
      where: { id: app.userId },
      data: { role: 'SENSEI' },
    })
  }

  revalidateTag('admin-apps', { expire: 0 })
  return NextResponse.json({ application: app })
}
