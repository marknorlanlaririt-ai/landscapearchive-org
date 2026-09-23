/**
 * Isometric TLA-VIS wordmark.
 * Front faces are solid; back / depth edges are faint (T-example language).
 * Depth recedes up-left. Each glyph is one extruded solid (plus holes).
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const DEPTH = 22
const CX = Math.cos(Math.PI / 6)
const CY = Math.sin(Math.PI / 6)

function iso(x, y, z) {
  return [x - z * CX, y - z * CY]
}

function extrude(points, d = DEPTH) {
  const front = []
  const back = []
  const depth = []
  const n = points.length
  for (let i = 0; i < n; i++) {
    const a = points[i]
    const c = points[(i + 1) % n]
    front.push([iso(a[0], a[1], 0), iso(c[0], c[1], 0)])
    back.push([iso(a[0], a[1], d), iso(c[0], c[1], d)])
    depth.push([iso(a[0], a[1], 0), iso(a[0], a[1], d)])
  }
  return { front, back, depth, outline: points }
}

const H = 100
const T = 20

function letterT() {
  const w = 62
  const stem = 20
  const x0 = (w - stem) / 2
  return {
    width: w,
    ...extrude([
      [0, 0],
      [w, 0],
      [w, T],
      [x0 + stem, T],
      [x0 + stem, H],
      [x0, H],
      [x0, T],
      [0, T]
    ])
  }
}

function letterL() {
  const w = 54
  return {
    width: w,
    ...extrude([
      [0, 0],
      [T, 0],
      [T, H - T],
      [w, H - T],
      [w, H],
      [0, H]
    ])
  }
}

function mergeExtrudes(parts, width) {
  return {
    width,
    front: parts.flatMap((part) => part.front),
    back: parts.flatMap((part) => part.back),
    depth: parts.flatMap((part) => part.depth),
    outlines: parts.map((part) => part.outline)
  }
}

function letterFromRings(width, outer, holes) {
  const parts = [extrude(outer), ...holes.map((hole) => extrude(hole))]
  return {
    width,
    front: parts.flatMap((part) => part.front),
    back: parts.flatMap((part) => part.back),
    depth: parts.flatMap((part) => part.depth),
    outlines: [outer],
    holes
  }
}

/** Poppins Bold A, narrowed so TLA does not outweigh VIS. */
function letterA() {
  const s = 0.82
  const outer = [
    [74.79, 100],
    [68.8, 82.34],
    [31.48, 82.34],
    [25.5, 100],
    [0, 100],
    [30.5, 0],
    [70.5, 0],
    [100.57, 100]
  ].map(([x, y]) => [x * s, y])
  const hole = [
    [37.89, 63.53],
    [62.54, 63.53],
    [50.14, 26.92]
  ].map(([x, y]) => [x * s, y])
  return letterFromRings(83, outer, [hole])
}

function letterHyphen() {
  const w = 36
  return {
    width: w,
    ...extrude([
      [0, 42],
      [w, 42],
      [w, 60],
      [0, 60]
    ])
  }
}

function letterV() {
  return {
    width: 102,
    ...extrude([
      [0, 0],
      [25.93, 0],
      [50.71, 75.5],
      [75.64, 0],
      [101.42, 0],
      [65.95, 100],
      [35.47, 100]
    ])
  }
}

function letterI() {
  const w = 26
  return {
    width: w,
    ...extrude([
      [0, 0],
      [w, 0],
      [w, H],
      [0, H]
    ])
  }
}

function letterS() {
  const fill = [
    [38.1, 100],
    [28, 99.1],
    [21.8, 97.6],
    [16.2, 95.3],
    [11.3, 92.2],
    [5.4, 86.2],
    [2.5, 81.4],
    [0.7, 75.9],
    [0, 69.8],
    [25.3, 69.8],
    [26.5, 74.6],
    [28.1, 77.1],
    [31.4, 79.7],
    [35.8, 80.9],
    [40.7, 80.7],
    [43.5, 79.9],
    [46.7, 77.7],
    [48.1, 75.6],
    [48.7, 73.2],
    [48.6, 69.5],
    [47.7, 67.5],
    [45.5, 65],
    [40.4, 61.9],
    [19.3, 54.5],
    [11.1, 50.3],
    [4.6, 44],
    [2.2, 39.8],
    [0.8, 34.8],
    [0.3, 29.1],
    [1.4, 20.6],
    [4.7, 13.5],
    [7.1, 10.5],
    [10.2, 7.7],
    [17.4, 3.4],
    [21.5, 1.9],
    [30.8, 0.2],
    [41.1, 0.2],
    [50.5, 1.9],
    [58.4, 5.4],
    [61.9, 7.7],
    [64.9, 10.5],
    [69.5, 17],
    [71, 20.7],
    [72.5, 29.2],
    [46.7, 29.2],
    [46.2, 26.3],
    [44.2, 22.7],
    [40.9, 20.3],
    [36.7, 19.1],
    [33.7, 19.1],
    [30, 20.1],
    [27.3, 22.2],
    [26.1, 24.2],
    [25.6, 29.5],
    [26.6, 32.2],
    [28.5, 34.4],
    [35.6, 38.1],
    [54.8, 45.2],
    [62.9, 49.4],
    [69.4, 55.6],
    [71.8, 59.7],
    [73.2, 64.5],
    [73.6, 72.7],
    [72.7, 77.9],
    [69.5, 85.1],
    [66.2, 89.4],
    [62.1, 93],
    [54.4, 97.2],
    [48.4, 99]
  ]
  // Outer silhouette only — no inner-bowl vertices. Depth only at left/top
  // corners so the bowls stay clean (the red-X kinks on the previous S).
  const outer = [
    [38.1, 100],
    [11.3, 92.2],
    [0, 69.8],
    [11.1, 50.3],
    [0.8, 34.8],
    [7.1, 10.5],
    [30.8, 0.2],
    [69.5, 17],
    [73.2, 64.5],
    [54.4, 97.2]
  ]
  const body = extrude(outer)
  const depth = []
  for (const point of outer) {
    const [x, y] = point
    const leftOrTop = x < 16 || y < 14
    if (leftOrTop) {
      depth.push([iso(x, y, 0), iso(x, y, DEPTH)])
    }
  }
  return {
    width: 76,
    front: [],
    back: body.back,
    depth,
    outlines: [fill]
  }
}

const GAP = 14
const letters = [
  letterT(),
  letterL(),
  letterA(),
  letterHyphen(),
  letterV(),
  letterI(),
  letterS()
]

let cursor = 0
const placed = []
for (const letter of letters) {
  placed.push({ ...letter, ox: cursor })
  cursor += letter.width + GAP
}

const allPts = []
for (const letter of placed) {
  for (const layer of ['front', 'back', 'depth']) {
    for (const [a, b] of letter[layer]) {
      allPts.push([a[0] + letter.ox, a[1]], [b[0] + letter.ox, b[1]])
    }
  }
  const outlines = letter.outlines || (letter.outline ? [letter.outline] : [])
  for (const outline of outlines) {
    for (const [x, y] of outline) {
      allPts.push(iso(x + letter.ox, y, 0), iso(x + letter.ox, y, DEPTH))
    }
  }
}

let minX = Infinity
let minY = Infinity
let maxX = -Infinity
let maxY = -Infinity
for (const [x, y] of allPts) {
  minX = Math.min(minX, x)
  minY = Math.min(minY, y)
  maxX = Math.max(maxX, x)
  maxY = Math.max(maxY, y)
}

const pad = 10
minX -= pad
minY -= pad
maxX += pad
maxY += pad
const width = maxX - minX
const height = maxY - minY

function shift([x, y], ox) {
  return [x + ox - minX, y - minY]
}

function lineMarkup(edges, ox) {
  return edges
    .map(([a, b]) => {
      const p = shift(a, ox)
      const q = shift(b, ox)
      return `    <line x1="${p[0].toFixed(2)}" y1="${p[1].toFixed(2)}" x2="${q[0].toFixed(2)}" y2="${q[1].toFixed(2)}" />`
    })
    .join('\n')
}

function isoFront(points, ox) {
  return points.map(([x, y]) => {
    const [sx, sy] = iso(x + ox, y, 0)
    return [sx - minX, sy - minY]
  })
}

function polyPoints(points, ox) {
  return isoFront(points, ox)
    .map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`)
    .join(' ')
}

function pathRing(points, ox) {
  const pts = isoFront(points, ox)
  const [x0, y0] = pts[0]
  const rest = pts
    .slice(1)
    .map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`)
    .join(' ')
  return `M${x0.toFixed(2)},${y0.toFixed(2)} L${rest} Z`
}

function letterHoles(letter) {
  if (letter.holes?.length) return letter.holes
  if (letter.hole) return [letter.hole]
  return []
}

const backLines = placed.map((letter) => lineMarkup(letter.back, letter.ox)).join('\n')
const depthLines = placed.map((letter) => lineMarkup(letter.depth, letter.ox)).join('\n')
const fills = placed
  .flatMap((letter) => {
    const outlines = letter.outlines || (letter.outline ? [letter.outline] : [])
    const holes = letterHoles(letter)
    return outlines.map((outline, index) => {
      if (index === 0 && holes.length) {
        const d = [pathRing(outline, letter.ox), ...holes.map((hole) => pathRing(hole, letter.ox))].join(' ')
        return `    <path fill-rule="evenodd" d="${d}" />`
      }
      return `    <polygon points="${polyPoints(outline, letter.ox)}" />`
    })
  })
  .join('\n')

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width.toFixed(2)} ${height.toFixed(2)}" role="img" aria-labelledby="tla-vis-wordmark-title">
  <title id="tla-vis-wordmark-title">TLA-VIS</title>
  <g fill="none" stroke-linecap="square" stroke-linejoin="miter">
    <g stroke="#9a9a9a" stroke-width="1" stroke-opacity="0.28">
${backLines}
    </g>
    <g stroke="#7a7a7a" stroke-width="1.05" stroke-opacity="0.42">
${depthLines}
    </g>
  </g>
  <g fill="#111111">
${fills}
  </g>
</svg>
`

const targets = [
  join(here, '../public/foundation-wing/tla-vis-wordmark.svg'),
  join(here, '../../la-frontend/public/foundation-wing/tla-vis-wordmark.svg')
]

for (const target of targets) {
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, svg)
  console.log(`wrote ${target}  ${width.toFixed(1)}×${height.toFixed(1)}`)
}
