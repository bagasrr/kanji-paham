import { NextRequest, NextResponse } from 'next/server'
import { requireStaff } from '@/lib/admin'
import { type BackupScope, exportDatabaseSnapshot } from '@/lib/backup'

export const dynamic = 'force-dynamic'

const VALID_SCOPES = new Set<BackupScope>(['all', 'kanji', 'exams', 'users'])

export async function GET(req: NextRequest) {
  const guard = await requireStaff(true)
  if (guard.error) return guard.error

  const rawScope = (req.nextUrl.searchParams.get('scope') || 'all') as BackupScope
  if (!VALID_SCOPES.has(rawScope)) {
    return NextResponse.json({ error: 'Scope backup tidak valid.' }, { status: 400 })
  }

  try {
    const snapshot = await exportDatabaseSnapshot(rawScope)
    const dateSlug = new Date().toISOString().slice(0, 10)
    const filename = `kanjipaham-backup-${rawScope}-${dateSlug}.json`

    return new NextResponse(JSON.stringify(snapshot, null, 2), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-store',
      },
    })
  } catch (err) {
    console.error('[Backup Database GET]', err)
    return NextResponse.json({ error: 'Gagal membuat snapshot database.' }, { status: 500 })
  }
}
