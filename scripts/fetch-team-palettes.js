#!/usr/bin/env node
/**
 * Fetches every football team crest from https://img.singhs.com.np/team/{id}.png,
 * extracts the dominant team colors, and writes src/lib/teamData.ts.
 * Team names are read from the image host's team browser (TEAM_NAMES map).
 *
 * Run: node scripts/fetch-team-palettes.js
 */
const fs = require('fs')
const path = require('path')
const zlib = require('zlib')

const TEAM_BASE = 'https://img.singhs.com.np/team/'
const SOURCE_PAGE = 'https://img.singhs.com.np/'

/* ---------- PNG decoding (all standard color types & bit depths) ---------- */
const PASSES = [
  [0, 0, 8, 8], [4, 0, 8, 8], [0, 4, 4, 8], [2, 0, 4, 4], [0, 2, 2, 4], [1, 0, 2, 2], [0, 1, 1, 2],
]
function paeth(a, b, c) {
  const p = a + b - c
  const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c)
  return pa <= pb && pa <= pc ? a : pb <= pc ? b : c
}
function unfilter(raw, width, height, samples, bitDepth) {
  const bitsPerPixel = samples * bitDepth
  const bpp = Math.max(1, Math.ceil(bitsPerPixel / 8))
  const stride = Math.ceil((width * bitsPerPixel) / 8)
  const out = Buffer.alloc(height * stride)
  let rp = 0
  for (let y = 0; y < height; y++) {
    const f = raw[rp++]
    const rowStart = y * stride
    for (let x = 0; x < stride; x++) {
      const rv = raw[rp++]
      const a = x >= bpp ? out[rowStart + x - bpp] : 0
      const b = y > 0 ? out[rowStart - stride + x] : 0
      const c = x >= bpp && y > 0 ? out[rowStart - stride + x - bpp] : 0
      let v
      if (f === 0) v = rv
      else if (f === 1) v = rv + a
      else if (f === 2) v = rv + b
      else if (f === 3) v = rv + ((a + b) >> 1)
      else if (f === 4) v = rv + paeth(a, b, c)
      else throw new Error('unsupported PNG filter ' + f)
      out[rowStart + x] = v & 0xff
    }
  }
  return { out, stride, rp }
}
function readSample(row, idx, bitDepth) {
  if (bitDepth === 8) return row[idx]
  if (bitDepth === 16) return row[idx * 2]
  const bitPos = idx * bitDepth
  const byte = row[bitPos >> 3]
  const shift = 8 - bitDepth - (bitPos & 7)
  return (byte >> shift) & ((1 << bitDepth) - 1)
}
function decodePng(buf) {
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error('not a PNG')
  let pos = 8
  let width, height, bitDepth, colorType, interlace = 0
  let plte = null, trns = null
  const idat = []
  while (pos < buf.length) {
    if (pos + 8 > buf.length) break
    const len = buf.readUInt32BE(pos)
    const type = buf.toString('ascii', pos + 4, pos + 8)
    const data = buf.subarray(pos + 8, pos + 8 + len)
    pos += 12 + len
    if (type === 'IHDR') {
      width = data.readUInt32BE(0); height = data.readUInt32BE(4)
      bitDepth = data[8]; colorType = data[9]; interlace = data[12]
    } else if (type === 'PLTE') plte = data
    else if (type === 'tRNS') trns = data
    else if (type === 'IDAT') idat.push(data)
    else if (type === 'IEND') break
  }
  const samplesMap = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }
  const samples = samplesMap[colorType]
  if (!samples) throw new Error('unsupported PNG color type ' + colorType)
  if (colorType === 3 && !plte) throw new Error('missing PNG palette')
  const raw = zlib.inflateSync(Buffer.concat(idat))
  const pixels = new Uint8Array(width * height * 4)

  function decodePass(x0, y0, dx, dy, rawStart) {
    const pw = Math.ceil((width - x0) / dx)
    const ph = Math.ceil((height - y0) / dy)
    if (pw <= 0 || ph <= 0 || width <= x0 || height <= y0) return rawStart
    const { out, stride, rp } = unfilter(raw.subarray(rawStart), pw, ph, samples, bitDepth)
    const maxVal = (1 << bitDepth) - 1
    for (let py = 0; py < ph; py++) {
      const row = out.subarray(py * stride, (py + 1) * stride)
      for (let px = 0; px < pw; px++) {
        let r, g, b, a = 255
        if (colorType === 3) {
          const idx = readSample(row, px, bitDepth)
          const p = idx * 3
          r = plte[p]; g = plte[p + 1]; b = plte[p + 2]
          if (trns && idx < trns.length) a = trns[idx]
        } else if (colorType === 0) {
          let v = readSample(row, px, bitDepth)
          v = Math.round((v * 255) / maxVal)
          r = g = b = v
        } else if (colorType === 4) {
          let v = readSample(row, px * 2, bitDepth)
          v = Math.round((v * 255) / maxVal)
          let al = readSample(row, px * 2 + 1, bitDepth)
          a = Math.round((al * 255) / maxVal)
          r = g = b = v
        } else if (colorType === 2) {
          if (bitDepth === 16) { r = row[px * 6]; g = row[px * 6 + 2]; b = row[px * 6 + 4] }
          else { r = row[px * 3]; g = row[px * 3 + 1]; b = row[px * 3 + 2] }
        } else if (colorType === 6) {
          if (bitDepth === 16) { r = row[px * 8]; g = row[px * 8 + 2]; b = row[px * 8 + 4]; a = row[px * 8 + 6] }
          else { r = row[px * 4]; g = row[px * 4 + 1]; b = row[px * 4 + 2]; a = row[px * 4 + 3] }
        }
        const X = x0 + px * dx, Y = y0 + py * dy
        const o = (Y * width + X) * 4
        pixels[o] = r; pixels[o + 1] = g; pixels[o + 2] = b; pixels[o + 3] = a
      }
    }
    return rawStart + rp
  }

  if (interlace === 0) decodePass(0, 0, 1, 1, 0)
  else {
    let start = 0
    for (const [x0, y0, dx, dy] of PASSES) start = decodePass(x0, y0, dx, dy, start)
  }
  return { width, height, pixels }
}

/* ---------- Palette extraction ---------- */
function extractPalette(img, maxColors = 6) {
  const { width: W, height: H, pixels } = img
  const step = Math.max(1, Math.floor(Math.max(W, H) / 220))
  const counts = new Map()
  let total = 0
  for (let y = 0; y < H; y += step) {
    for (let x = 0; x < W; x += step) {
      const o = (y * W + x) * 4
      if (pixels[o + 3] < 160) continue
      const key = (pixels[o] << 16) | (pixels[o + 1] << 8) | pixels[o + 2]
      counts.set(key, (counts.get(key) || 0) + 1)
      total++
    }
  }
  if (total === 0) return ['#000000']
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1])
  const dist = (a, b) => {
    const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255
    const br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255
    return Math.sqrt((ar - br) ** 2 + (ag - bg) ** 2 + (ab - bb) ** 2)
  }
  const picked = []
  for (const [key, count] of sorted) {
    if (picked.length >= maxColors) break
    const share = count / total
    if (picked.length >= 3 && share < 0.02) break
    if (share < 0.006) break
    if (picked.some(p => dist(p.key, key) < 42)) continue
    picked.push({ key })
  }
  return picked.map(p => '#' + p.key.toString(16).padStart(6, '0'))
}

/* ---------- Color naming (nearest CSS named color) ---------- */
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
  let best = CSS_NAMES[0], bestD = Infinity
  for (const c of CSS_NAMES) {
    const d = (c.r - r) ** 2 + (c.g - g) ** 2 + (c.b - b) ** 2
    if (d < bestD) { bestD = d; best = c }
  }
  return best.name
}

/* ---------- Slug helpers ---------- */
function slugify(name) {
  const map = { ø: 'o', Ø: 'o', ł: 'l', Ł: 'l', đ: 'd', Đ: 'd', ß: 'ss', æ: 'ae', Æ: 'ae', œ: 'oe', Œ: 'oe', ı: 'i', ğ: 'g', ş: 's', ç: 'c', ð: 'd', þ: 'th' }
  const base = name
    .replace(/[øØłŁđĐßæÆœŒığşçðþ]/g, ch => map[ch] ?? ch)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return base || 'team'
}

async function main() {
  const html = await (await fetch(SOURCE_PAGE)).text()
  const m = html.match(/const TEAM_NAMES = (\{[^;\n]+\});/)
  if (!m) throw new Error('Could not find TEAM_NAMES in source page')
  const teamNames = JSON.parse(m[1])

  const entries = Object.entries(teamNames)
  console.log(`Fetching crests for ${entries.length} teams…`)

  const existingDirs = new Set(
    fs.readdirSync(path.join(__dirname, '..', 'src/app'), { withFileTypes: true })
      .filter(d => d.isDirectory())
      .map(d => d.name)
  )
  const usedSlugs = new Set()
  const results = new Array(entries.length)
  let next = 0, failed = 0, done = 0

  async function worker() {
    while (next < entries.length) {
      const idx = next++
      const [id, name] = entries[idx]
      let colors
      try {
        let lastErr
        for (let attempt = 0; attempt < 3; attempt++) {
          try {
            const res = await fetch(`${TEAM_BASE}${id}.png`)
            if (!res.ok) throw new Error(`HTTP ${res.status}`)
            const buf = Buffer.from(await res.arrayBuffer())
            colors = extractPalette(decodePng(buf))
            lastErr = null
            break
          } catch (e) {
            lastErr = e
            await new Promise(r => setTimeout(r, 800 * (attempt + 1)))
          }
        }
        if (lastErr) throw lastErr
      } catch (err) {
        failed++
        console.warn(`FAILED ${id} (${name}): ${err.message}`)
        colors = ['#000000']
      }
      const base = `${slugify(name)}-color-codes`
      let slug = base
      if (usedSlugs.has(slug) || existingDirs.has(slug)) slug = `${slugify(name)}-${id}-color-codes`
      usedSlugs.add(slug)
      results[idx] = { id, name, slug, colors }
      done++
      if (done % 500 === 0) console.log(`  ${done}/${entries.length} processed`)
    }
  }
  await Promise.all(Array.from({ length: 24 }, worker))

  const sorted = results.filter(Boolean).sort((a, b) => a.name.localeCompare(b.name, 'en') || a.id.localeCompare(b.id))
  const lines = sorted.map(({ id, name, slug, colors }) => {
    const colorList = colors
      .map(hex => `{ hex: '${hex}', name: '${nearestName(hex).replace(/'/g, "\\'")}' }`)
      .join(', ')
    return `  { id: '${id}', name: ${JSON.stringify(name)}, slug: '${slug}', colors: [${colorList}] },`
  })

  const output = `// Auto-generated by scripts/fetch-team-palettes.js — do not edit by hand.
// Team crests are served from ${TEAM_BASE}<team-id>.png

export interface TeamColor {
  hex: string
  name: string
}

export interface FootballTeam {
  id: string
  name: string
  slug: string
  colors: TeamColor[]
}

export const TEAM_IMAGE_BASE = '${TEAM_BASE}'

export function teamImageUrl(id: string): string {
  return \`\${TEAM_IMAGE_BASE}\${id}.png\`
}

export const FOOTBALL_TEAMS: FootballTeam[] = [
${lines.join('\n')}
]
`
  fs.writeFileSync(path.join(__dirname, '..', 'src/lib/teamData.ts'), output, 'utf8')
  console.log(`Wrote ${sorted.length} teams (${failed} failed) to src/lib/teamData.ts`)
}

main().catch(err => { console.error(err); process.exit(1) })
