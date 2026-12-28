import { KanaWriteClient } from '@/components/KanaWriteClient'
import type { KanaEntry } from '@/lib/types'

interface Props {
  searchParams: Promise<{ char?: string }>
}

export default async function KanaWritePage({ searchParams }: Props) {
  const sp = await searchParams
  const data = await import('@/data/kana/kana.json').then((m) =>
    (m.default as KanaEntry[]).filter((entry) => Boolean(entry.svgFile))
  )

  return <KanaWriteClient data={data} initialChar={sp.char} />
}
