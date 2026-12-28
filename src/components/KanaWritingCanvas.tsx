'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { CheckCircle2, Eraser, Eye, EyeOff, Hash, Play, RotateCcw } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'
import { parseKanjiVgSvg, type KanjiVgData } from '@/lib/kanjivg'

interface Point {
  x: number
  y: number
}

interface Props {
  character: string
  svgFile: string
  showResult: boolean
  showGuide: boolean
  showNumbers: boolean
  onToggleResult: () => void
  onToggleGuide: () => void
  onToggleNumbers: () => void
}

const COPY = {
  id: {
    strokes: (curr: number, target: number) =>
      target > 0 ? `Goresan: ${curr} / ${target}` : `Goresan: ${curr}`,
    strokeDone: 'Jumlah goresan pas! Klik Lihat Hasil atau Panduan untuk mencocokkan.',
    animate: 'Animasi',
    showResult: 'Lihat Hasil',
    guideOn: 'Panduan',
    numbers: 'Nomor',
    undo: 'Undo',
    clear: 'Hapus',
    drawHint: 'Tulis huruf di kotak ini dengan jari atau mouse',
    svgError: 'Urutan goresan belum tersedia, tapi kamu tetap bisa latihan menulis.',
  },
  en: {
    strokes: (curr: number, target: number) =>
      target > 0 ? `Strokes: ${curr} / ${target}` : `Strokes: ${curr}`,
    strokeDone: 'Stroke count matches! Tap Show Result or Guide to check.',
    animate: 'Animate',
    showResult: 'Show Result',
    guideOn: 'Guide',
    numbers: 'Numbers',
    undo: 'Undo',
    clear: 'Clear',
    drawHint: 'Trace the character here with your finger or mouse',
    svgError: 'Stroke guide unavailable, but you can still practice writing.',
  },
} as const

export function KanaWritingCanvas({
  character,
  svgFile,
  showResult,
  showGuide,
  showNumbers,
  onToggleResult,
  onToggleGuide,
  onToggleNumbers,
}: Props) {
  const { lang } = useLanguage()
  const t = COPY[lang]

  const containerRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const isDrawingRef = useRef(false)
  const activeStrokeRef = useRef<Point[]>([])

  const [svgData, setSvgData] = useState<KanjiVgData>({ strokes: [], numbers: [] })
  const [svgError, setSvgError] = useState(false)
  const [userStrokes, setUserStrokes] = useState<Point[][]>([])
  const [animStep, setAnimStep] = useState<number | null>(null)
  const animTimerRef = useRef<number | null>(null)

  const redrawCanvas = useCallback((strokes: Point[][], liveStroke?: Point[]) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    const dpr = window.devicePixelRatio || 1
    const targetW = Math.max(1, Math.round(rect.width * dpr))
    const targetH = Math.max(1, Math.round(rect.height * dpr))
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW
      canvas.height = targetH
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, rect.width, rect.height)

    const isDark = document.documentElement.classList.contains('dark')
    ctx.strokeStyle = isDark ? '#F5EDE4' : '#241F20'
    ctx.lineWidth = Math.max(8, rect.width * 0.038)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'

    const drawPath = (pts: Point[]) => {
      if (pts.length === 0) return
      ctx.beginPath()
      ctx.moveTo(pts[0].x * rect.width, pts[0].y * rect.height)
      if (pts.length === 1) {
        ctx.lineTo(pts[0].x * rect.width + 0.01, pts[0].y * rect.height + 0.01)
      } else {
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x * rect.width, pts[i].y * rect.height)
        }
      }
      ctx.stroke()
    }

    for (const s of strokes) drawPath(s)
    if (liveStroke && liveStroke.length > 0) drawPath(liveStroke)
  }, [])

  // Stop any running animation cleanly
  const stopAnimation = useCallback(() => {
    if (animTimerRef.current !== null) {
      window.clearTimeout(animTimerRef.current)
      animTimerRef.current = null
    }
    setAnimStep(null)
  }, [])

  // Load and parse KanjiVG SVG whenever svgFile changes
  useEffect(() => {
    let cancelled = false
    if (animTimerRef.current !== null) {
      window.clearTimeout(animTimerRef.current)
      animTimerRef.current = null
    }

    fetch(`/svg/kanji/${svgFile}`)
      .then((res) => {
        if (!res.ok) throw new Error('SVG not found')
        return res.text()
      })
      .then((text) => {
        if (cancelled) return
        setAnimStep(null)
        setSvgData(parseKanjiVgSvg(text))
        setSvgError(false)
      })
      .catch(() => {
        if (cancelled) return
        setAnimStep(null)
        setSvgData({ strokes: [], numbers: [] })
        setSvgError(true)
      })

    return () => {
      cancelled = true
      if (animTimerRef.current !== null) {
        window.clearTimeout(animTimerRef.current)
        animTimerRef.current = null
      }
    }
  }, [svgFile])

  // Clear strokes when switching character
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      setUserStrokes([])
      activeStrokeRef.current = []
      redrawCanvas([])
    })
    return () => window.cancelAnimationFrame(rafId)
  }, [character, redrawCanvas])

  // Redraw when window resizes or strokes change
  useEffect(() => {
    redrawCanvas(userStrokes)
    const onResize = () => redrawCanvas(userStrokes)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [userStrokes, redrawCanvas])

  const getNormalizedPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect()
    return {
      x: Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)),
    }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    isDrawingRef.current = true
    const pt = getNormalizedPoint(e)
    activeStrokeRef.current = [pt]
    redrawCanvas(userStrokes, activeStrokeRef.current)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return
    const pt = getNormalizedPoint(e)
    activeStrokeRef.current.push(pt)
    redrawCanvas(userStrokes, activeStrokeRef.current)
  }

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return
    isDrawingRef.current = false
    const completed = activeStrokeRef.current
    activeStrokeRef.current = []
    if (completed.length > 0) {
      setUserStrokes((prev) => [...prev, completed])
    }
  }

  const handleUndo = () => {
    setUserStrokes((prev) => prev.slice(0, -1))
  }

  const handleClear = () => {
    activeStrokeRef.current = []
    setUserStrokes([])
    redrawCanvas([])
  }

  const handleAnimate = () => {
    if (svgData.strokes.length === 0) return
    stopAnimation()

    let step = 0
    const tick = () => {
      setAnimStep(step)
      step += 1
      if (step < svgData.strokes.length) {
        animTimerRef.current = window.setTimeout(tick, 550)
      } else {
        animTimerRef.current = window.setTimeout(() => {
          setAnimStep(null)
          animTimerRef.current = null
        }, 1200)
      }
    }
    tick()
  }

  const targetCount = svgData.strokes.length
  const countMatches = targetCount > 0 && userStrokes.length === targetCount

  return (
    <div className="space-y-4">
      <style>{`
        @keyframes kanaStrokeDraw {
          from { stroke-dashoffset: 100; }
          to { stroke-dashoffset: 0; }
        }
      `}</style>

      {/* Square Writing Pad */}
      <div
        ref={containerRef}
        className="relative aspect-square w-full max-w-[340px] mx-auto bg-white dark:bg-card-muted/40 border-2 border-border-color rounded-3xl overflow-hidden shadow-inner"
      >
        {/* Japanese Quadrant Guidelines */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none text-border-color"
          viewBox="0 0 100 100"
          aria-hidden="true"
        >
          <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 3" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 3" />
        </svg>

        {/* KanjiVG Guide & Stroke Animation Layer */}
        {svgData.strokes.length > 0 && (showGuide || animStep !== null) && (
          <svg
            viewBox="0 0 109 109"
            className="absolute inset-0 w-full h-full pointer-events-none p-2"
            aria-hidden="true"
          >
            {/* Base faint guide */}
            {showGuide &&
              svgData.strokes.map((d, idx) => (
                <path
                  key={`guide-${character}-${idx}`}
                  d={d}
                  fill="none"
                  stroke="currentColor"
                  className="text-text-subtle/35 dark:text-text-muted/35"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}

            {/* Animated stroke order overlay */}
            {animStep !== null &&
              svgData.strokes.slice(0, animStep + 1).map((d, idx) => {
                const isActive = idx === animStep
                return (
                  <path
                    key={`anim-${character}-${idx}-${animStep === idx ? 'go' : 'done'}`}
                    d={d}
                    pathLength={100}
                    fill="none"
                    stroke={isActive ? 'var(--primary)' : 'var(--secondary)'}
                    strokeWidth={isActive ? '4.8' : '4.0'}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={
                      isActive
                        ? {
                            strokeDasharray: 100,
                            strokeDashoffset: 100,
                            animation: 'kanaStrokeDraw 0.45s ease-out forwards',
                          }
                        : undefined
                    }
                  />
                )
              })}

            {/* Stroke Numbers */}
            {showNumbers &&
              svgData.numbers.map((n, idx) => (
                <text
                  key={`num-${character}-${idx}`}
                  transform={n.transform}
                  fontSize="8"
                  fontWeight="700"
                  fill={animStep === idx ? 'var(--primary)' : 'var(--text-muted)'}
                  opacity={animStep !== null && idx > animStep ? 0.3 : 0.85}
                >
                  {n.text}
                </text>
              ))}
          </svg>
        )}

        {/* Hint text when empty */}
        {userStrokes.length === 0 && !showGuide && animStep === null && (
          <div className="absolute inset-0 flex items-center justify-center p-6 text-center pointer-events-none">
            <span className="text-xs font-medium text-text-subtle">{t.drawHint}</span>
          </div>
        )}

        {/* Interactive Drawing Canvas */}
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
          style={{ touchAction: 'none' }}
          aria-label={t.drawHint}
          className="absolute inset-0 w-full h-full cursor-crosshair"
        />
      </div>

      {/* Stroke Counter (hidden when guide is off) */}
      {showGuide && (
        <div className="flex flex-col items-center gap-1.5 text-center">
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${
              countMatches
                ? 'bg-success/15 text-success border-success/30'
                : 'bg-surface text-text-muted border-border-color'
            }`}
          >
            {t.strokes(userStrokes.length, targetCount)}
          </span>
          {countMatches && <p className="text-xs text-success font-medium">{t.strokeDone}</p>}
          {svgError && <p className="text-xs text-text-muted">{t.svgError}</p>}
        </div>
      )}

      {/* Canvas Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={handleAnimate}
          disabled={svgData.strokes.length === 0}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-hover disabled:opacity-50 transition-colors cursor-pointer"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          {t.animate}
        </button>

        <button
          type="button"
          onClick={onToggleResult}
          aria-pressed={showResult}
          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
            showResult
              ? 'bg-primary/10 text-primary border-primary/40'
              : 'bg-surface text-text-muted border-border-color hover:text-text-main'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          {t.showResult}
        </button>

        <button
          type="button"
          onClick={onToggleGuide}
          aria-pressed={showGuide}
          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
            showGuide
              ? 'bg-primary/10 text-primary border-primary/40'
              : 'bg-surface text-text-muted border-border-color hover:text-text-main'
          }`}
        >
          {showGuide ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          {t.guideOn}
        </button>

        <button
          type="button"
          onClick={onToggleNumbers}
          aria-pressed={showNumbers}
          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
            showNumbers
              ? 'bg-primary/10 text-primary border-primary/40'
              : 'bg-surface text-text-muted border-border-color hover:text-text-main'
          }`}
        >
          <Hash className="w-3.5 h-3.5" />
          {t.numbers}
        </button>

        <button
          type="button"
          onClick={handleUndo}
          disabled={userStrokes.length === 0}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface border border-border-color text-text-main text-xs font-semibold hover:border-primary/40 disabled:opacity-45 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          {t.undo}
        </button>

        <button
          type="button"
          onClick={handleClear}
          disabled={userStrokes.length === 0}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface border border-border-color text-text-main text-xs font-semibold hover:border-error/40 hover:text-error disabled:opacity-45 transition-colors cursor-pointer"
        >
          <Eraser className="w-3.5 h-3.5" />
          {t.clear}
        </button>
      </div>
    </div>
  )
}
