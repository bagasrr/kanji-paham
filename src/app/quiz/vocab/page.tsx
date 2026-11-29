import { getVocabExamCounts } from '@/lib/exercises'
import { VocabExamPractice } from '@/components/VocabExamPractice'

export const dynamic = 'force-dynamic'

export default async function VocabExamPage() {
  const counts = await getVocabExamCounts()
  return <VocabExamPractice counts={counts} />
}
