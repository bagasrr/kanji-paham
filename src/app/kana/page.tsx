import { KanaClient } from '@/components/KanaClient'
import type { KanaEntry } from '@/lib/types'

export default async function KanaPage() {
  // Read kana data
  const data = await import('@/data/kana/kana.json').then((m) => m.default as KanaEntry[])

  return (
    <div className="px-4 py-6">
      <KanaClient data={data} />
    </div>
  )
}
