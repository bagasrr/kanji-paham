'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { RotateCw } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'
import { parseKanjiVgSvg, type KanjiVgData } from '@/lib/kanjivg'

interface Props {
  character: string
  svgUrl: string
}

const COPY = {
  id: {
    replayAria: (char: string) => `Ulangi animasi urutan goresan kanji ${char}`,
    hintIdle: 'Ketuk atau arahkan kursor untuk ulangi',
    hintPlaying: 'Memutar urutan goresan...',
  },
  en: {
    replayAria: (char: string) => `Replay stroke order animation for kanji ${char}`,
    hintIdle: 'Tap or hover to replay',
    hintPlaying: 'Playing stroke order...',
  },
} as const

function getStrokeDurationMs(totalStrokes: number): number {
  if (totalStrokes <= 5) return 380
  if (totalStrokes <= 10) return 300
  if (totalStrokes <= 16) return 240
  return 190
}

export function KanjiStrokePlayer({ character, svgUrl }: Props) {
  const { lang } = useLanguage()
  const t = COPY[lang]

  const [svgData, setSvgData] = useState<KanjiVgData | null>(null)
  const [svgError, setSvgError] = useState(false)
  /** Active stroke index during animation, or `null` when resting on the full completed Kanji. */
  const [animStep, setAnimStep] = useState<number | null>(null)

  const timerRef = useRef<number | null>(null)
  const isAnimatingRef = useRef(false)

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const runAnimation = useCallback(
    (strokeCount: number) => {
      clearTimer()
      if (strokeCount === 0) {
        isAnimatingRef.current = false
        setAnimStep(null)
        return
      }

      const stepMs = getStrokeDurationMs(strokeCount)
      isAnimatingRef.current = true
      let step = 0

      const tick = () => {
        setAnimStep(step)
        step += 1
        if (step < strokeCount) {
          timerRef.current = window.setTimeout(tick, stepMs)
        } else {
          timerRef.current = window.setTimeout(() => {
            isAnimatingRef.current = false
            setAnimStep(null)
            timerRef.current = null
          }, stepMs + 180)
        }
      }

      tick()
    },
    [clearTimer]
  )

  useEffect(() => {
    let cancelled = false
    clearTimer()
    isAnimatingRef.current = false

    fetch(svgUrl)
      .then((res) => {
        if (!res.ok) throw new Error('SVG not found')
        return res.text()
      })
      .then((text) => {
        if (cancelled) return
        const parsed = parseKanjiVgSvg(text)
        setSvgData(parsed)
        setSvgError(parsed.strokes.length === 0)

        const prefersReducedMotion =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches

        if (prefersReducedMotion || parsed.strokes.length === 0) {
          setAnimStep(null)
        } else {
          runAnimation(parsed.strokes.length)
        }
      })
      .catch(() => {
        if (cancelled) return
        setSvgData(null)
        setSvgError(true)
        setAnimStep(null)
      })

    return () => {
      cancelled = true
      clearTimer()
      isAnimatingRef.current = false
    }
  }, [svgUrl, clearTimer, runAnimation])

  const handleReplay = () => {
    if (!svgData || svgData.strokes.length === 0) return
    runAnimation(svgData.strokes.length)
  }

  const handleMouseEnter = () => {
    // Only auto-replay on hover when resting so hovering mid-animation doesn't jitter.
    if (isAnimatingRef.current) return
    if (!svgData || svgData.strokes.length === 0) return
    runAnimation(svgData.strokes.length)
  }

  const isAnimating = animStep !== null
  const totalStrokes = svgData?.strokes.length ?? 0

  return (
    <div className="relative z-10 flex flex-col items-center gap-2.5 my-2">
      <style>{`
        @keyframes kanjiHeroStrokeDraw {
          from { stroke-dashoffset: 100; }
          to { stroke-dashoffset: 0; }
        }
      `}</style>

      <button
        type="button"
        onClick={handleReplay}
        onMouseEnter={handleMouseEnter}
        disabled={svgError}
        aria-label={t.replayAria(character)}
        className="group relative w-48 h-48 sm:w-52 sm:h-52 md:w-60 md:h-60 flex items-center justify-center rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 cursor-pointer disabled:cursor-default transition-transform active:scale-[0.98]"
      >
        {svgData && totalStrokes > 0 ? (
          <svg
            viewBox="0 0 109 109"
            className="w-full h-full drop-shadow-sm select-none"
            aria-hidden="true"
          >
            {/* Subtle ghost silhouette visible only during animation */}
            {isAnimating &&
              svgData.strokes.map((d, idx) => (
                <path
                  key={`ghost-${character}-${idx}`}
                  d={d}
                  fill="none"
                  stroke="currentColor"
                  className="text-text-subtle/25 dark:text-text-muted/25"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}

            {/* Main vector strokes: sequential draw while animating, full crisp Kanji at rest */}
            {svgData.strokes.map((d, idx) => {
              if (isAnimating && idx > animStep) return null
              const isCurrent = isAnimating && idx === animStep
              const stepMs = getStrokeDurationMs(totalStrokes)
              return (
                <path
                  key={`stroke-${character}-${idx}-${isCurrent ? 'anim' : 'rest'}`}
                  d={d}
                  pathLength={isCurrent ? 100 : undefined}
                  fill="none"
                  stroke={isCurrent ? 'var(--primary)' : 'currentColor'}
                  className={isCurrent ? undefined : 'text-text-main'}
                  strokeWidth={isCurrent ? '4.8' : '4.4'}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={
                    isCurrent
                      ? {
                          strokeDasharray: 100,
                          strokeDashoffset: 100,
                          animation: `kanjiHeroStrokeDraw ${stepMs}ms ease-out forwards`,
                        }
                      : undefined
                  }
                />
              )
            })}

            {/* Stroke numbers visible only during animation */}
            {isAnimating &&
              svgData.numbers.map((n, idx) => (
                <text
                  key={`num-${character}-${idx}`}
                  transform={n.transform}
                  fontSize="7.5"
                  fontWeight="700"
                  fill={animStep === idx ? 'var(--primary)' : 'var(--text-muted)'}
                  opacity={idx > animStep ? 0.25 : 0.85}
                >
                  {n.text}
                </text>
              ))}
          </svg>
        ) : (
          <span className="text-[120px] sm:text-[136px] md:text-[156px] font-jp leading-none select-none text-text-main drop-shadow-sm">
            {character}
          </span>
        )}
      </button>

      {!svgError && (
        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex items-center gap-1.5 text-[11px] font-medium text-text-muted hover:text-primary transition-colors cursor-pointer"
        >
          <RotateCw className={`w-3 h-3 ${isAnimating ? 'animate-spin text-primary' : ''}`} />
          <span>{isAnimating ? t.hintPlaying : t.hintIdle}</span>
        </button>
      )}
    </div>
  )
}
