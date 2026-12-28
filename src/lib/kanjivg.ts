export interface KanjiVgNumber {
  text: string
  transform: string
}

export interface KanjiVgData {
  strokes: string[]
  numbers: KanjiVgNumber[]
}

/** Parse a KanjiVG SVG XML document into ordered stroke path strings and stroke number labels. */
export function parseKanjiVgSvg(svgText: string): KanjiVgData {
  const doc = new DOMParser().parseFromString(svgText, 'image/svg+xml')
  const pathGroup = doc.querySelector('g[id^="kvg:StrokePaths_"]') ?? doc
  const strokes = Array.from(pathGroup.querySelectorAll('path'))
    .map((p) => p.getAttribute('d') ?? '')
    .filter(Boolean)

  const numGroup = doc.querySelector('g[id^="kvg:StrokeNumbers_"]')
  const numbers = numGroup
    ? Array.from(numGroup.querySelectorAll('text')).map((el) => ({
        text: el.textContent?.trim() ?? '',
        transform: el.getAttribute('transform') ?? '',
      }))
    : []

  return { strokes, numbers }
}
