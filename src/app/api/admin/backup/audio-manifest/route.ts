import { NextRequest, NextResponse } from 'next/server'
import { requireStaff } from '@/lib/admin'
import { collectAudioManifest } from '@/lib/backup'

export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  const guard = await requireStaff(true)
  if (guard.error) return guard.error

  try {
    const manifest = await collectAudioManifest()
    const download = req.nextUrl.searchParams.get('download') === '1'
    if (download) {
      const dateSlug = new Date().toISOString().slice(0, 10)
      return new NextResponse(JSON.stringify(manifest, null, 2), {
        status: 200,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Content-Disposition': `attachment; filename="kanjipaham-audio-manifest-${dateSlug}.json"`,
          'Cache-Control': 'no-store',
        },
      })
    }

    return NextResponse.json(manifest)
  } catch (err) {
    console.error('[Backup Audio Manifest GET]', err)
    return NextResponse.json({ error: 'Gagal memuat daftar file voice.' }, { status: 500 })
  }
}
