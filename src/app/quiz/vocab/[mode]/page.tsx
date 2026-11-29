import { notFound } from 'next/navigation'
import { VocabExamSession, type VocabExamMode } from '@/components/VocabExamSession'

interface Props {
  params: Promise<{ mode: string }>
}

const VALID_MODES = new Set<VocabExamMode>(['all', 'para', 'usage'])

export default async function VocabExamModePage({ params }: Props) {
  const { mode } = await params
  if (!VALID_MODES.has(mode as VocabExamMode)) {
    notFound()
  }

  return <VocabExamSession mode={mode as VocabExamMode} />
}
