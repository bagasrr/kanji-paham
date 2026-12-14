import {
  getUserDoneDokkaiIds,
  normalizeDokkaiLimit,
  normalizeDokkaiPage,
  normalizeDokkaiStatus,
  queryDokkaiPassages,
} from '@/lib/exercises'
import { auth } from '@/lib/auth'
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
  const [sp, session] = await Promise.all([searchParams, auth()])
  const page = normalizeDokkaiPage(sp.page)
  const limit = normalizeDokkaiLimit(sp.limit)
  const kind = (sp.kind ?? 'all').trim() || 'all'
  const q = (sp.q ?? '').trim()
  const status = normalizeDokkaiStatus(sp.status)

  const dbDoneIds = await getUserDoneDokkaiIds(session?.user?.id)

  // On initial SSR when status=todo|done, client will also merge localStorage doneIds
  const initialData = await queryDokkaiPassages({
    page,
    limit,
    kind,
    q,
    status: 'all',
    doneIds: dbDoneIds,
  })

  return (
    <DokkaiPractice
      initialData={initialData}
      initialKind={kind}
      initialQuery={q}
      initialStatus={status}
    />
  )
}
