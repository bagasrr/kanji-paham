import {
  normalizeDokkaiLimit,
  normalizeDokkaiPage,
  normalizeDokkaiStatus,
  queryDokkaiPassages,
} from '@/lib/exercises'
import { getAllKanjiReferenceMap } from '@/lib/kanji'
import { DokkaiPractice } from '@/components/DokkaiPractice'

interface Props {
  searchParams: Promise<{
    page?: string
    limit?: string
    kind?: string
    q?: string
    status?: string
  }>
}

export default async function DokkaiPage({ searchParams }: Props) {
  const sp = await searchParams
  const page = normalizeDokkaiPage(sp.page)
  const limit = normalizeDokkaiLimit(sp.limit)
  const kind = (sp.kind ?? 'all').trim() || 'all'
  const q = (sp.q ?? '').trim()
  const status = normalizeDokkaiStatus(sp.status)

  const allKanjiMap = await getAllKanjiReferenceMap()
  // On initial SSR when status=todo|done, client will re-query with localStorage doneIds
  const initialData = await queryDokkaiPassages(
    { page, limit, kind, q, status: 'all' },
    allKanjiMap
  )

  return (
    <DokkaiPractice
      initialData={initialData}
      initialKind={kind}
      initialQuery={q}
      initialStatus={status}
    />
  )
}
