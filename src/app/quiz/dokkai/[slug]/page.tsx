import { notFound } from 'next/navigation'
import { getDokkaiPassageBySlug } from '@/lib/exercises'
import { getAllKanjiReferenceMap } from '@/lib/kanji'
import { DokkaiReader } from '@/components/DokkaiReader'

interface Props {
  params: Promise<{ slug: string }>
}

export default async function DokkaiDetailPage({ params }: Props) {
  const { slug } = await params
  const allKanjiMap = await getAllKanjiReferenceMap()
  const result = await getDokkaiPassageBySlug(slug, allKanjiMap)

  if (!result) {
    notFound()
  }

  return (
    <DokkaiReader
      key={result.passage.id}
      passage={result.passage}
      prevPassage={result.prevPassage}
      nextPassage={result.nextPassage}
      kanjiMap={result.kanjiMap}
    />
  )
}
