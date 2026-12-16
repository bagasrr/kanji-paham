import { NextResponse } from 'next/server'
import { requireStaff } from '@/lib/admin'
import { getBackupSummary } from '@/lib/backup'

export const dynamic = 'force-dynamic'

export async function GET() {
  const guard = await requireStaff(true)
  if (guard.error) return guard.error

  try {
    const summary = await getBackupSummary()
    return NextResponse.json({ summary })
  } catch (err) {
    console.error('[Backup Summary GET]', err)
    return NextResponse.json({ error: 'Gagal memuat ringkasan backup database.' }, { status: 500 })
  }
}
