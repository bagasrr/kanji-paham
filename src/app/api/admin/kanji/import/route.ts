import { NextRequest, NextResponse } from 'next/server'
import { revalidateTag } from 'next/cache'
import { Prisma } from '@prisma/client'
import { requireStaff } from '@/lib/admin'
import { prisma } from '@/lib/prisma'
import { kanjiToSvgFilename, resolveLevelAndSubLevel, toKanjiCsvRecord } from '@/lib/kanji'
import { parseKanjiCsv, planKanjiCsvMerge, type KanjiCsvRecord } from '@/lib/kanji-csv'

export const dynamic = 'force-dynamic'

const MAX_CSV_BYTES = 5 * 1024 * 1024
const MAX_CSV_ROWS = 2500
const CREATE_CHUNK_SIZE = 200
const UPDATE_BATCH_CONCURRENCY = 8

function chunkArray<T>(items: readonly T[], size: number): T[][] {
  const chunks: T[][] = []
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size))
  }
  return chunks
}

async function runInBatches<T>(
  items: readonly T[],
  concurrency: number,
  fn: (item: T) => Promise<unknown>
): Promise<void> {
  for (const batch of chunkArray(items, concurrency)) {
    await Promise.all(batch.map(fn))
  }
}

export async function POST(request: NextRequest) {
  const { error } = await requireStaff()
  if (error) return error

  let body: { csvText?: unknown; mode?: unknown }
  try {
    body = (await request.json()) as { csvText?: unknown; mode?: unknown }
  } catch {
    return NextResponse.json({ error: 'Format payload tidak valid' }, { status: 400 })
  }

  const mode = body.mode === 'commit' ? 'commit' : body.mode === 'preview' ? 'preview' : null
  if (!mode) {
    return NextResponse.json({ error: 'Mode import harus preview atau commit' }, { status: 400 })
  }

  if (typeof body.csvText !== 'string' || !body.csvText.trim()) {
    return NextResponse.json({ error: 'Isi file CSV tidak boleh kosong' }, { status: 400 })
  }
  if (Buffer.byteLength(body.csvText, 'utf8') > MAX_CSV_BYTES) {
    return NextResponse.json({ error: 'Ukuran file CSV maksimal 5 MB' }, { status: 400 })
  }

  const { headers, rows } = parseKanjiCsv(body.csvText)
  if (!headers.includes('character')) {
    return NextResponse.json(
      { error: 'Header CSV wajib memiliki kolom "character"' },
      { status: 400 }
    )
  }
  if (rows.length === 0) {
    return NextResponse.json({ error: 'Tidak ada baris data pada file CSV' }, { status: 400 })
  }
  if (rows.length > MAX_CSV_ROWS) {
    return NextResponse.json(
      { error: `Maksimal ${MAX_CSV_ROWS} baris kanji per import` },
      { status: 400 }
    )
  }

  const chars = Array.from(
    new Set(rows.map((r) => (r.character ?? '').trim()).filter(Boolean))
  )
  const existingRows = await prisma.kanji.findMany({
    where: { character: { in: chars } },
    include: { vocab: { orderBy: { id: 'asc' } } },
  })
  const existingMap = new Map<string, KanjiCsvRecord>()
  for (const k of existingRows) {
    existingMap.set(k.character, toKanjiCsvRecord(k))
  }

  const plan = planKanjiCsvMerge(rows, existingMap)

  if (mode === 'preview') {
    return NextResponse.json({
      summary: plan.summary,
      previewItems: plan.previewItems.slice(0, 100),
      hasMorePreview: plan.previewItems.length > 100,
    })
  }

  if (plan.operations.length === 0) {
    return NextResponse.json({
      committed: false,
      summary: plan.summary,
      previewItems: plan.previewItems.slice(0, 100),
    })
  }

  const createKanjis: Prisma.KanjiCreateManyInput[] = []
  const kanjiUpdates: Array<{
    character: string
    data: NonNullable<(typeof plan.operations)[number]['updateKanjiData']>
  }> = []
  const createVocabs: Prisma.VocabCreateManyInput[] = []
  const vocabUpdates: Array<(typeof plan.operations)[number]['updateVocabs'][number]> = []

  const subLevelCache = new Map<string, { levelId: number; subLevelId: number; jlpt: number; subLevel: number }>()

  for (const op of plan.operations) {
    if (op.action === 'create' && op.createKanji) {
      const cacheKey = `${op.createKanji.jlpt}:${op.createKanji.subLevel}`
      let resolved = subLevelCache.get(cacheKey)
      if (!resolved) {
        resolved = await resolveLevelAndSubLevel({
          jlpt: op.createKanji.jlpt,
          subLevel: op.createKanji.subLevel,
        })
        subLevelCache.set(cacheKey, resolved)
      }
      createKanjis.push({
        character: op.createKanji.character,
        strokes: op.createKanji.strokes,
        jlpt: resolved.jlpt,
        subLevel: resolved.subLevel,
        levelId: resolved.levelId,
        subLevelId: resolved.subLevelId,
        meanings: op.createKanji.meanings,
        meanings_id: op.createKanji.meanings_id,
        readings_on: op.createKanji.readings_on,
        readings_kun: op.createKanji.readings_kun,
        keyword: op.createKanji.keyword,
        keyword_id: op.createKanji.keyword_id,
        mnemonic: op.createKanji.mnemonic,
        mnemonic_id: op.createKanji.mnemonic_id,
        components: op.createKanji.components,
        radicals: op.createKanji.radicals,
        soundHooks:
          op.createKanji.soundHooks.length > 0
            ? (op.createKanji.soundHooks as unknown as Prisma.InputJsonValue)
            : Prisma.DbNull,
        svgFile: kanjiToSvgFilename(op.createKanji.character),
      })
    } else if (op.action === 'update' && op.updateKanjiData) {
      kanjiUpdates.push({ character: op.character, data: op.updateKanjiData })
    }

    for (const v of op.createVocabs) {
      createVocabs.push({
        kanjiChar: op.character,
        word: v.word,
        reading: v.reading,
        meanings: v.meanings,
        meanings_id: v.meanings_id,
        mnemonic: v.mnemonic,
        mnemonic_id: v.mnemonic_id,
        examples:
          v.examples.length > 0
            ? (v.examples as unknown as Prisma.InputJsonValue)
            : Prisma.DbNull,
      })
    }

    for (const vUp of op.updateVocabs) {
      vocabUpdates.push(vUp)
    }
  }

  try {
    // Non-interactive bulk creates + idempotent batched updates avoid 30s Prisma interactive transaction expiry on large JLPT CSVs.
    for (const chunk of chunkArray(createKanjis, CREATE_CHUNK_SIZE)) {
      await prisma.kanji.createMany({ data: chunk, skipDuplicates: true })
    }

    for (const chunk of chunkArray(createVocabs, CREATE_CHUNK_SIZE)) {
      await prisma.vocab.createMany({ data: chunk })
    }

    await runInBatches(kanjiUpdates, UPDATE_BATCH_CONCURRENCY, ({ character, data: u }) =>
      prisma.kanji.update({
        where: { character },
        data: {
          ...(u.keyword !== undefined ? { keyword: u.keyword } : {}),
          ...(u.keyword_id !== undefined ? { keyword_id: u.keyword_id } : {}),
          ...(u.mnemonic !== undefined ? { mnemonic: u.mnemonic } : {}),
          ...(u.mnemonic_id !== undefined ? { mnemonic_id: u.mnemonic_id } : {}),
          ...(u.meanings !== undefined ? { meanings: u.meanings } : {}),
          ...(u.meanings_id !== undefined ? { meanings_id: u.meanings_id } : {}),
          ...(u.readings_on !== undefined ? { readings_on: u.readings_on } : {}),
          ...(u.readings_kun !== undefined ? { readings_kun: u.readings_kun } : {}),
          ...(u.components !== undefined ? { components: u.components } : {}),
          ...(u.radicals !== undefined ? { radicals: u.radicals } : {}),
          ...(u.soundHooks !== undefined
            ? { soundHooks: u.soundHooks as unknown as Prisma.InputJsonValue }
            : {}),
        },
      })
    )

    await runInBatches(vocabUpdates, UPDATE_BATCH_CONCURRENCY, (vUp) =>
      prisma.vocab.update({
        where: { id: vUp.id },
        data: {
          ...(vUp.meanings !== undefined ? { meanings: vUp.meanings } : {}),
          ...(vUp.meanings_id !== undefined ? { meanings_id: vUp.meanings_id } : {}),
          ...(vUp.mnemonic !== undefined ? { mnemonic: vUp.mnemonic } : {}),
          ...(vUp.mnemonic_id !== undefined ? { mnemonic_id: vUp.mnemonic_id } : {}),
          ...(vUp.examples !== undefined
            ? { examples: vUp.examples as unknown as Prisma.InputJsonValue }
            : {}),
        },
      })
    )
  } catch (err) {
    console.error('[api/admin/kanji/import]', err)
    revalidateTag('kanji', { expire: 0 })
    return NextResponse.json(
      {
        error:
          'Gagal menerapkan merge ke database. Silakan coba lagi (data aman, merge bersifat idempoten).',
      },
      { status: 500 }
    )
  }

  revalidateTag('kanji', { expire: 0 })

  return NextResponse.json({
    committed: true,
    summary: plan.summary,
    previewItems: plan.previewItems.slice(0, 100),
    hasMorePreview: plan.previewItems.length > 100,
  })
}
