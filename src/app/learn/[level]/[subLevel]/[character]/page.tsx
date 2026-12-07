import { notFound } from 'next/navigation'
import { getKanjiDetailLight, getKanjiNavInSubLevel, getSubLevelMeta } from '@/lib/kanji'
import { KanjiCard } from '@/components/KanjiCard'
import { KanjiNavigation } from '@/components/KanjiNavigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default async function KanjiDetailPage({
  params,
}: {
  params: Promise<{ level: string; subLevel: string; character: string }>
}) {
  const { level, subLevel, character } = await params
  const levelNum = parseInt(level, 10) as 1 | 2 | 3 | 4 | 5
  const subLevelNum = parseInt(subLevel, 10)
  const decoded = decodeURIComponent(character)

  const [entry, navChars, subMeta] = await Promise.all([
    getKanjiDetailLight(decoded),
    getKanjiNavInSubLevel(levelNum, subLevelNum),
    getSubLevelMeta(levelNum, subLevelNum),
  ])

  const index = navChars.findIndex((c) => c === decoded)
  if (!entry || index === -1) notFound()

  const prevKanji = index > 0 ? navChars[index - 1] : null
  const nextKanji = index < navChars.length - 1 ? navChars[index + 1] : null

  const baseUrl = `/learn/${level}/${subLevel}`
  const subTitle = subMeta?.title_id || subMeta?.title || `Bagian ${subLevelNum}`

  return (
    <div className="py-4 pb-20">
      <Link
        href={baseUrl}
        className="inline-flex items-center gap-2 text-sm text-text-muted mb-6 hover:text-primary transition-colors font-medium bg-surface px-4 py-2 rounded-full border border-border-color shadow-sm"
      >
        <ArrowLeft size={16} /> Kembali ke {subTitle}
      </Link>

      <KanjiCard entry={entry} />

      <KanjiNavigation
        prevUrl={prevKanji ? `${baseUrl}/${encodeURIComponent(prevKanji)}` : undefined}
        nextUrl={nextKanji ? `${baseUrl}/${encodeURIComponent(nextKanji)}` : undefined}
      />
    </div>
  )
}
