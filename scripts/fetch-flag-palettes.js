#!/usr/bin/env node
/**
 * Fetches every flag image, extracts its dominant flag colors, and writes
 * src/lib/flagData.ts with country names, palettes, and image URLs.
 *
 * Run: node scripts/fetch-flag-palettes.js
 */
const fs = require('fs')
const path = require('path')
const zlib = require('zlib')

const COUNTRY_IDS = [
  'afghanistan', 'albania', 'algeria', 'andorra', 'angola', 'anguilla', 'antigua_and_barbuda', 'argentina', 'armenia', 'australia', 'austria', 'azerbaijan', 'bahamas', 'bahrain', 'bangladesh', 'barbados', 'belarus', 'belgium', 'belize', 'benin', 'bermuda', 'bhutan', 'bolivia', 'bosnia_and_herzegovina', 'botswana', 'brazil', 'british_virgin_islands', 'brunei', 'bulgaria', 'burkina_faso', 'burundi', 'cambodia', 'cameroon', 'canada', 'cape_verde', 'cayman_islands', 'chad', 'chile', 'china', 'chinese_taipei', 'colombia', 'comoros', 'congo_drc', 'cook_islands', 'costa_rica', 'croatia', 'cuba', 'cyprus', 'czechia', 'denmark', 'dominica', 'dominican_republic', 'ecuador', 'el_salvador', 'england', 'equatorial_guinea', 'eritrea', 'estonia', 'eswatini', 'ethiopia', 'faroe_islands', 'fiji', 'finland', 'france', 'gabon', 'gambia', 'georgia', 'germany', 'ghana', 'gibraltar', 'greece', 'grenada', 'guam', 'guatemala', 'guinea_bissau', 'guyana', 'haiti', 'honduras', 'hong_kong', 'hungary', 'iceland', 'india', 'indonesia', 'iran', 'iraq', 'ireland', 'israel', 'italy', 'ivory_coast', 'jamaica', 'japan', 'jordan', 'kazakhstan', 'kenya', 'kiribati', 'kosovo', 'kuwait', 'kyrgyzstan', 'laos', 'latvia', 'lebanon', 'lesotho', 'liberia', 'libya', 'liechtenstein', 'lithuania', 'luxembourg', 'macau', 'madagascar', 'malawi', 'malaysia', 'maldives', 'mali', 'malta', 'marshall_islands', 'mauritania', 'mexico', 'micronesia', 'moldova', 'monaco', 'montenegro', 'morocco', 'mozambique', 'myanmar', 'namibia', 'nauru', 'nepal', 'netherlands', 'new_caledonia', 'new_zealand', 'nicaragua', 'niger', 'nigeria', 'north_korea', 'north_macedonia', 'northern_ireland', 'norway', 'oman', 'pakistan', 'palau', 'palestine', 'panama', 'papua_new_guinea', 'paraguay', 'peru', 'philippines', 'poland', 'portugal', 'qatar', 'romania', 'russia', 'rwanda', 'saint_lucia', 'saint_vincent_and_the_grenadines', 'samoa', 'san_marino', 'sao_tome_and_principe', 'saudi_arabia', 'scotland', 'senegal', 'serbia', 'seychelles', 'sierra_leone', 'singapore', 'slovakia', 'slovenia', 'solomon_islands', 'somalia', 'south_africa', 'south_korea', 'south_sudan', 'spain', 'sri_lanka', 'sudan', 'suriname', 'sweden', 'switzerland', 'syria', 'tahiti', 'tajikistan', 'tanzania', 'thailand', 'togo', 'tonga', 'trinidad_and_tobago', 'tunisia', 'turkey', 'turkmenistan', 'tuvalu', 'uganda', 'ukraine', 'united_arab_emirates', 'uruguay', 'usa', 'uzbekistan', 'vanuatu', 'venezuela', 'vietnam', 'wales', 'yemen', 'zambia', 'zimbabwe',
]

const BASE_URL = 'https://img.singhs.com.np/country/'

const NAME_OVERRIDES = {
  usa: 'USA',
  congo_drc: 'DR Congo',
  chinese_taipei: 'Chinese Taipei',
  ivory_coast: 'Ivory Coast',
  sao_tome_and_principe: 'Sao Tome and Principe',
}
const SMALL_WORDS = new Set(['and', 'of', 'the'])

function displayName(id) {
  if (NAME_OVERRIDES[id]) return NAME_OVERRIDES[id]
  return id
    .split('_')
    .map((w, i) => (i > 0 && SMALL_WORDS.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(' ')
}

/* ---------- PNG decoding ---------- */
function decodePng(buf) {
  let pos = 8
  let width, height, bitDepth, colorType, interlace
  const idat = []
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos)
    const type = buf.toString('ascii', pos + 4, pos + 8)
    const data = buf.subarray(pos + 8, pos + 8 + len)
    pos += 12 + len
    if (type === 'IHDR') {
      width = data.readUInt32BE(0)
      height = data.readUInt32BE(4)
      bitDepth = data[8]
      colorType = data[9]
      interlace = data[12]
    } else if (type === 'IDAT') idat.push(data)
    else if (type === 'IEND') break
  }
  if (interlace !== 0 || bitDepth !== 8) throw new Error('unsupported PNG')
  const bpp = colorType === 6 ? 4 : colorType === 2 ? 3 : colorType === 0 ? 1 : colorType === 4 ? 2 : 0
  if (!bpp) throw new Error(`unsupported color type ${colorType}`)
  const raw = zlib.inflateSync(Buffer.concat(idat))
  const stride = width * bpp
  const out = Buffer.alloc(height * stride)
  let rp = 0
  for (let y = 0; y < height; y++) {
    const f = raw[rp++]
    for (let x = 0; x < stride; x++) {
      const rv = raw[rp++]
      const a = x >= bpp ? out[y * stride + x - bpp] : 0
      const b = y > 0 ? out[(y - 1) * stride + x] : 0
      const c = x >= bpp && y > 0 ? out[(y - 1) * stride + x - bpp] : 0
      let v
      if (f === 0) v = rv
      else if (f === 1) v = rv + a
      else if (f === 2) v = rv + b
      else if (f === 3) v = rv + ((a + b) >> 1)
      else {
        const p = a + b - c
        const pa = Math.abs(p - a)
        const pb = Math.abs(p - b)
        const pc = Math.abs(p - c)
        v = rv + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c)
      }
      out[y * stride + x] = v & 0xff
    }
  }
  return { width, height, bpp, data: out }
}

/* ---------- Palette extraction ---------- */
function extractPalette(img, maxColors = 5) {
  const { width: W, height: H, bpp, data } = img
  const counts = new Map()
  let total = 0
  const step = Math.max(1, Math.floor(Math.min(W, H) / 250))
  for (let y = 0; y < H; y += step) {
    for (let x = 0; x < W; x += step) {
      const i = (y * W + x) * bpp
      const alpha = bpp === 4 ? data[i + 3] : bpp === 2 ? data[i + 1] : 255
      if (alpha < 128) continue
      const r = data[i], g = data[i + 1], b = data[i + 2]
      const key = (r << 16) | (g << 8) | b
      counts.set(key, (counts.get(key) || 0) + 1)
      total++
    }
  }
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1])
  const picked = []
  const dist = (a, b) => {
    const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255
    const br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255
    return Math.sqrt((ar - br) ** 2 + (ag - bg) ** 2 + (ab - bb) ** 2)
  }
  for (const [key, count] of sorted) {
    if (picked.length >= maxColors) break
    const share = count / total
    if (share < 0.005 && picked.length >= 3) continue
    if (picked.some(p => dist(p.key, key) < 48)) continue
    picked.push({ key, count, share })
  }
  return picked.map(({ key }) => '#' + key.toString(16).padStart(6, '0'))
}

/* ---------- Nearest CSS color name ---------- */
function loadCssNames() {
  const src = fs.readFileSync(path.join(__dirname, '..', 'src/components/tools/ColorReferenceTool.tsx'), 'utf8')
  const block = src.slice(src.indexOf('const CSS_NAMED'), src.indexOf('const TAILWIND_COLORS'))
  const names = []
  for (const m of block.matchAll(/\{ name: '([^']+)', hex: '(#[0-9a-fA-F]{6})' \}/g)) {
    const hex = m[2].toLowerCase()
    names.push({
      name: m[1],
      r: parseInt(hex.slice(1, 3), 16),
      g: parseInt(hex.slice(3, 5), 16),
      b: parseInt(hex.slice(5, 7), 16),
    })
  }
  return names
}
const CSS_NAMES = loadCssNames()
function nearestName(hex) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  let best = CSS_NAMES[0]
  let bestD = Infinity
  for (const c of CSS_NAMES) {
    const d = (c.r - r) ** 2 + (c.g - g) ** 2 + (c.b - b) ** 2
    if (d < bestD) { bestD = d; best = c }
  }
  return best.name
}

async function fetchPalette(id) {
  const res = await fetch(`${BASE_URL}${id}.png`)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  return extractPalette(decodePng(buf))
}

async function main() {
  const results = new Array(COUNTRY_IDS.length)
  let next = 0
  let failed = 0
  async function worker() {
    while (next < COUNTRY_IDS.length) {
      const idx = next++
      const id = COUNTRY_IDS[idx]
      try {
        const palette = await fetchPalette(id)
        results[idx] = { id, colors: palette }
      } catch (err) {
        failed++
        console.warn(`FAILED ${id}: ${err.message}`)
        results[idx] = { id, colors: [] }
      }
    }
  }
  await Promise.all(Array.from({ length: 10 }, worker))

  const lines = results.map(({ id, colors }) => {
    const colorList = colors
      .map(hex => `{ hex: '${hex}', name: '${nearestName(hex).replace(/'/g, "\\'")}' }`)
      .join(', ')
    return `  { id: '${id}', name: '${displayName(id).replace(/'/g, "\\'")}', colors: [${colorList}] },`
  })

  const output = `// Auto-generated by scripts/fetch-flag-palettes.js — do not edit by hand.
// Flag images are served from ${BASE_URL}<country-id>.png

export interface FlagColor {
  hex: string
  name: string
}

export interface FlagCountry {
  id: string
  name: string
  colors: FlagColor[]
}

export const FLAG_IMAGE_BASE = '${BASE_URL}'

export function flagImageUrl(id: string): string {
  return \`\${FLAG_IMAGE_BASE}\${id}.png\`
}

export const FLAG_COUNTRIES: FlagCountry[] = [
${lines.join('\n')}
]
`
  fs.writeFileSync(path.join(__dirname, '..', 'src/lib/flagData.ts'), output, 'utf8')
  console.log(`Wrote ${results.length} countries (${failed} failed) to src/lib/flagData.ts`)
}

main().catch(err => { console.error(err); process.exit(1) })
