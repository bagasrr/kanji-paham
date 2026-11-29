'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'

interface Props {
  prevUrl?: string
  nextUrl?: string
  onNavigate?: () => void
}

export function KanjiNavigation({ prevUrl, nextUrl, onNavigate }: Props) {
  const router = useRouter()
  const { lang } = useLanguage()
  const isId = lang === 'id'

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const target = e.target as HTMLElement | null
      const tag = target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return
      }
      if (e.key === 'ArrowLeft' && prevUrl) {
        onNavigate?.()
        router.push(prevUrl)
      } else if (e.key === 'ArrowRight' && nextUrl) {
        onNavigate?.()
        router.push(nextUrl)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [prevUrl, nextUrl, router, onNavigate])

  return (
    <div className="mt-8 max-w-4xl mx-auto flex flex-col items-center">
      <div className="w-full flex flex-row items-center justify-between gap-4">
        {prevUrl ? (
          <Link
            href={prevUrl}
            onClick={() => onNavigate?.()}
            className="flex-1 flex justify-center items-center gap-2 px-6 py-4 rounded-2xl border border-border-color bg-surface hover:bg-card-muted transition-colors text-text-main font-medium shadow-sm hover:shadow"
          >
            <ChevronLeft size={20} /> <span>{isId ? 'Sebelumnya' : 'Previous'}</span>
          </Link>
        ) : (
          <div className="flex-1" />
        )}

        {nextUrl ? (
          <Link
            href={nextUrl}
            onClick={() => onNavigate?.()}
            className="flex-1 flex justify-center items-center gap-2 px-6 py-4 rounded-2xl bg-primary text-white hover:bg-primary-hover transition-colors font-bold shadow-md hover:shadow-lg"
          >
            <span>{isId ? 'Berikutnya' : 'Next'}</span> <ChevronRight size={20} className="text-white" />
          </Link>
        ) : (
          <div className="flex-1" />
        )}
      </div>
      <p className="mt-4 text-xs text-text-subtle hidden md:block">
        {isId ? 'Gunakan tombol' : 'Use'}{' '}
        <kbd className="px-1.5 py-0.5 bg-surface border border-border-color rounded text-[10px]">←</kbd>{' '}
        {isId ? 'dan' : 'and'}{' '}
        <kbd className="px-1.5 py-0.5 bg-surface border border-border-color rounded text-[10px]">→</kbd>{' '}
        {isId ? 'untuk navigasi cepat' : 'for quick navigation'}
      </p>
    </div>
  )
}
