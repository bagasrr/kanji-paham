import { redirect } from 'next/navigation'
import { parseJlptQuizLevel } from '@/lib/quiz'
import { JlptQuizHub } from '@/components/JlptQuizHub'

interface Props {
  searchParams: Promise<{ level?: string }>
}

export default async function GlobalQuizPage({ searchParams }: Props) {
  const sp = await searchParams
  const legacyLevel = parseJlptQuizLevel(sp.level)
  if (legacyLevel !== null) {
    redirect(`/quiz/jlpt/n${legacyLevel}`)
  }

  return <JlptQuizHub />
}
