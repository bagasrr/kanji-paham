import { notFound } from 'next/navigation'
import { parseJlptQuizLevel } from '@/lib/quiz'
import { JlptQuizSession } from '@/components/JlptQuizSession'

interface Props {
  params: Promise<{ level: string }>
}

export default async function JlptLevelQuizPage({ params }: Props) {
  const { level: rawLevel } = await params
  const level = parseJlptQuizLevel(rawLevel)

  if (level === null) {
    notFound()
  }

  return <JlptQuizSession level={level} />
}
