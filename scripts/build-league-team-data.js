#!/usr/bin/env node
/**
 * Builds local logo manifests and extracted color palettes for NBA, NFL, NHL,
 * College Football (FBS) and Men's College Basketball teams.
 *
 * College Football and Men's College Basketball logos are downloaded from
 * ESPN's standings and team feeds into public/college-football-team-logos/
 * and public/mens-college-basketball-team-logos/.
 *
 * Run: node scripts/build-league-team-data.js
 */
// eslint-disable-next-line @typescript-eslint/no-require-imports
const fs = require('fs')
// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require('path')
// eslint-disable-next-line @typescript-eslint/no-require-imports
const zlib = require('zlib')

const ROOT = path.join(__dirname, '..')
const PUBLIC_DIR = path.join(ROOT, 'public')

const COLLEGE_SOURCES = {
  'college-football': {
    league: 'College Football',
    dir: 'college-football-team-logos',
    apiUrl: 'https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams?limit=1000',
    slugSuffix: 'college-football',
    apiOnly: true,
    requireLogo: true,
  },
  'college-basketball': {
    league: "Men's College Basketball",
    dir: 'mens-college-basketball-team-logos',
    standingsUrl: 'https://www.espn.com/mens-college-basketball/standings',
    apiUrl: 'https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/teams?limit=1000',
    idPattern: /\/mens-college-basketball\/team\/_\/id\/(\d+)/g,
    slugSuffix: 'college-basketball',
    expected: 365,
  },
}

const MANIFEST_SOURCES = [
  { sport: 'nba', dir: 'nba-team-logos', league: 'NBA', slugSuffix: 'nba' },
  { sport: 'nfl', dir: 'nfl-team-logos', league: 'NFL', slugSuffix: 'nfl' },
  { sport: 'nhl', dir: 'nhl-team-logos', league: 'NHL', slugSuffix: 'nhl' },
]

const API_SOURCES = [
  { sport: 'mlb', dir: 'mlb-team-logos', league: 'MLB', slugSuffix: 'mlb', constName: 'MLB_TEAMS', apiUrl: 'https://site.api.espn.com/apis/site/v2/sports/baseball/mlb/teams?limit=1000', requireLogo: true },
  { sport: 'mls', dir: 'mls-team-logos', league: 'MLS', slugSuffix: 'mls', constName: 'MLS_TEAMS', apiUrl: 'https://site.api.espn.com/apis/site/v2/sports/soccer/usa.1/teams?limit=1000', requireLogo: true },
  { sport: 'wnba', dir: 'wnba-team-logos', league: 'WNBA', slugSuffix: 'wnba', constName: 'WNBA_TEAMS', apiUrl: 'https://site.api.espn.com/apis/site/v2/sports/basketball/wnba/teams?limit=1000', requireLogo: true },
  { sport: 'nba-g-league', dir: 'nba-g-league-team-logos', league: 'NBA G League', slugSuffix: 'nba-g-league', constName: 'NBA_G_LEAGUE_TEAMS', apiUrl: 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba-development/teams?limit=1000', requireLogo: true },
  { sport: 'womens-college-basketball', dir: 'womens-college-basketball-team-logos', league: "Women's College Basketball", slugSuffix: 'womens-college-basketball', constName: 'WOMENS_COLLEGE_BASKETBALL_TEAMS', apiUrl: 'https://site.api.espn.com/apis/site/v2/sports/basketball/womens-college-basketball/teams?limit=1000', requireLogo: true },
  { sport: 'college-baseball', dir: 'college-baseball-team-logos', league: 'College Baseball', slugSuffix: 'college-baseball', constName: 'COLLEGE_BASEBALL_TEAMS', apiUrl: 'https://site.api.espn.com/apis/site/v2/sports/baseball/college-baseball/teams?limit=1000', requireLogo: true },
  { sport: 'mens-college-hockey', dir: 'mens-college-hockey-team-logos', league: "Men's College Hockey", slugSuffix: 'mens-college-hockey', constName: 'MENS_COLLEGE_HOCKEY_TEAMS', apiUrl: 'https://site.api.espn.com/apis/site/v2/sports/hockey/mens-college-hockey/teams?limit=1000', requireLogo: true },
  { sport: 'womens-college-hockey', dir: 'womens-college-hockey-team-logos', league: "Women's College Hockey", slugSuffix: 'womens-college-hockey', constName: 'WOMENS_COLLEGE_HOCKEY_TEAMS', apiUrl: 'https://site.api.espn.com/apis/site/v2/sports/hockey/womens-college-hockey/teams?limit=1000', requireLogo: true },
  { sport: 'womens-college-volleyball', dir: 'womens-college-volleyball-team-logos', league: "Women's College Volleyball", slugSuffix: 'womens-college-volleyball', constName: 'WOMENS_COLLEGE_VOLLEYBALL_TEAMS', apiUrl: 'https://site.api.espn.com/apis/site/v2/sports/volleyball/womens-college-volleyball/teams?limit=1000', requireLogo: true },
  { sport: 'ufl', dir: 'ufl-team-logos', league: 'UFL', slugSuffix: 'ufl', constName: 'UFL_TEAMS', apiUrl: 'https://site.api.espn.com/apis/site/v2/sports/football/ufl/teams?limit=1000', requireLogo: true },
]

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
          const al = readSample(row, px * 2 + 1, bitDepth)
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
  const src = fs.readFileSync(path.join(ROOT, 'src/components/tools/ColorReferenceTool.tsx'), 'utf8')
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

function safeFilename(name) {
  return name.replace(/[\\/:*?"<>|]/g, '-').replace(/\s+/g, ' ').trim() + '.png'
}

async function fetchWithRetry(url, attempts = 4) {
  let lastErr
  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return Buffer.from(await res.arrayBuffer())
    } catch (err) {
      lastErr = err
      await new Promise(resolve => setTimeout(resolve, 700 * (attempt + 1)))
    }
  }
  throw lastErr
}

async function buildCollegeManifest(sport, source) {
  console.log(`Fetching ${source.league} standings and team feed…`)
  const apiBuf = await fetchWithRetry(source.apiUrl)
  const apiJson = JSON.parse(apiBuf.toString('utf8'))
  const apiTeams = apiJson.sports[0].leagues[0].teams.map(entry => entry.team ?? entry)
  const byId = new Map(apiTeams.map(team => [String(team.id), team]))

  let rankedIds
  if (source.apiOnly) {
    rankedIds = apiTeams
      .filter(team => !source.requireLogo || (team.logos && team.logos.length > 0))
      .map(team => String(team.id))
  } else {
    const html = await fetchWithRetry(source.standingsUrl).then(buf => buf.toString('utf8'))
    rankedIds = []
    for (const match of html.matchAll(source.idPattern)) {
      if (!rankedIds.includes(match[1])) rankedIds.push(match[1])
    }
    const missing = rankedIds.filter(id => !byId.has(id))
    if (missing.length) throw new Error(`${source.league}: missing API metadata for IDs ${missing.join(', ')}`)
    if (source.expected && rankedIds.length !== source.expected) {
      throw new Error(`${source.league}: expected ${source.expected} teams, found ${rankedIds.length}`)
    }
  }

  const dir = path.join(PUBLIC_DIR, source.dir)
  fs.mkdirSync(dir, { recursive: true })
  const usedFiles = new Set()
  const manifest = new Array(rankedIds.length)
  let done = 0
  let next = 0
  const CONCURRENCY = 12

  async function worker() {
    while (next < rankedIds.length) {
      const i = next++
      const id = rankedIds[i]
      const team = byId.get(id)
      const name = team.displayName.trim()
      const logo = (team.logos ?? []).find(item => (item.rel ?? []).includes('default')) ?? team.logos?.[0]
      const sourceUrl = logo?.href ?? `https://a.espncdn.com/i/teamlogos/ncaa/500/${id}.png`
      let file = safeFilename(name)
      if (usedFiles.has(file)) file = safeFilename(`${name} ${id}`)
      usedFiles.add(file)

      const target = path.join(dir, file)
      let buf
      try {
        buf = fs.existsSync(target) && fs.statSync(target).size > 0
          ? fs.readFileSync(target)
          : await fetchWithRetry(sourceUrl)
        if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error('response is not a PNG')
        if (!fs.existsSync(target) || fs.statSync(target).size !== buf.length) fs.writeFileSync(target, buf)
      } catch (err) {
        throw new Error(`${source.league} logo failed for ${name} (${id}): ${err.message}`)
      }

      manifest[i] = {
        league: source.league,
        rank: i + 1,
        espn_id: id,
        abbreviation: team.abbreviation ?? '',
        name,
        slug: slugify(name),
        file,
        source: sourceUrl,
      }
      done++
      if (done % 100 === 0) console.log(`  ${done}/${rankedIds.length} ${source.league} logos`)
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, rankedIds.length) }, worker))

  fs.writeFileSync(path.join(dir, 'teams.json'), JSON.stringify(manifest, null, 2) + '\n')
  console.log(`Wrote ${manifest.length} ${source.league} logos + manifest to public/${source.dir}`)
  return manifest
}

async function buildApiManifest(source) {
  console.log(`Fetching ${source.league} team feed…`)
  const apiJson = JSON.parse((await fetchWithRetry(source.apiUrl)).toString('utf8'))
  const teams = apiJson.sports[0].leagues[0].teams.map(entry => entry.team ?? entry)
    .filter(team => !source.requireLogo || (team.logos && team.logos.length > 0))
  const dir = path.join(PUBLIC_DIR, source.dir)
  fs.mkdirSync(dir, { recursive: true })
  const usedFiles = new Set()
  const manifest = new Array(teams.length)
  let done = 0
  let next = 0
  const CONCURRENCY = 12

  async function worker() {
    while (next < teams.length) {
      const i = next++
      const team = teams[i]
      const id = String(team.id)
      const name = team.displayName.trim()
      const logo = (team.logos ?? []).find(item => (item.rel ?? []).includes('default')) ?? team.logos?.[0]
      const sourceUrl = logo?.href ?? ''
      if (!sourceUrl) throw new Error(`${source.league}: no logo URL for ${name}`)
      let file = safeFilename(name)
      if (usedFiles.has(file)) file = safeFilename(`${name} ${id}`)
      usedFiles.add(file)

      const target = path.join(dir, file)
      let buf
      try {
        buf = fs.existsSync(target) && fs.statSync(target).size > 0
          ? fs.readFileSync(target)
          : await fetchWithRetry(sourceUrl)
        if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error('response is not a PNG')
        if (!fs.existsSync(target) || fs.statSync(target).size !== buf.length) fs.writeFileSync(target, buf)
      } catch (err) {
        throw new Error(`${source.league} logo failed for ${name} (${id}): ${err.message}`)
      }

      manifest[i] = {
        league: source.league,
        rank: i + 1,
        espn_id: id,
        abbreviation: team.abbreviation ?? '',
        name,
        slug: slugify(name),
        file,
        source: sourceUrl,
      }
      done++
      if (done % 100 === 0) console.log(`  ${done}/${teams.length} ${source.league} logos`)
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, teams.length) }, worker))

  fs.writeFileSync(path.join(dir, 'teams.json'), JSON.stringify(manifest, null, 2) + '\n')
  console.log(`Wrote ${manifest.length} ${source.league} logos + manifest to public/${source.dir}`)
  return manifest
}

function readManifest(source) {
  const manifestPath = path.join(PUBLIC_DIR, source.dir, 'teams.json')
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  for (const item of manifest) {
    const file = path.join(PUBLIC_DIR, source.dir, item.file)
    if (!fs.existsSync(file)) throw new Error(`Missing logo file: ${file}`)
  }
  return manifest
}

function buildDataset(sport, source, manifest) {
  const sorted = [...manifest].sort((a, b) => a.name.localeCompare(b.name, 'en') || String(a.espn_id).localeCompare(String(b.espn_id)))
  const usedSlugs = new Set()
  const seenNames = new Map()
  const entries = sorted.map(item => {
    const id = String(item.espn_id)
    const name = item.name.trim()
    const count = (seenNames.get(name) ?? 0) + 1
    seenNames.set(name, count)
    const base = `${item.slug || slugify(name)}${count > 1 ? `-${id}` : ''}`
    let slug = `${base}-${source.slugSuffix}-color-codes`
    if (usedSlugs.has(slug)) slug = `${base}-${id}-${source.slugSuffix}-color-codes`
    usedSlugs.add(slug)

    const logoPath = path.join(PUBLIC_DIR, source.dir, item.file)
    let colors
    try {
      colors = extractPalette(decodePng(fs.readFileSync(logoPath)))
    } catch (err) {
      console.warn(`Palette failed for ${sport} ${name}: ${err.message}`)
      colors = ['#000000']
    }
    const logo = `/${source.dir}/${encodeURIComponent(item.file)}`
    return { id, name, slug, logo, colors }
  })
  return entries
}

function tsEntry(entry) {
  const colorList = entry.colors
    .map(hex => `{ hex: '${hex}', name: '${nearestName(hex).replace(/'/g, "\\'")}' }`)
    .join(', ')
  return `  { id: ${JSON.stringify(entry.id)}, name: ${JSON.stringify(entry.name)}, slug: ${JSON.stringify(entry.slug)}, logo: ${JSON.stringify(entry.logo)}, colors: [${colorList}] },`
}

async function main() {
  const manifests = {}
  for (const source of MANIFEST_SOURCES) {
    manifests[source.sport] = readManifest(source)
  }
  for (const [sport, source] of Object.entries(COLLEGE_SOURCES)) {
    manifests[sport] = await buildCollegeManifest(sport, source)
  }
  for (const source of API_SOURCES) {
    manifests[source.sport] = await buildApiManifest(source)
  }

  const datasetDefs = [
    { sport: 'nba', constName: 'NBA_TEAMS', source: MANIFEST_SOURCES.find(item => item.sport === 'nba') },
    { sport: 'nfl', constName: 'NFL_TEAMS', source: MANIFEST_SOURCES.find(item => item.sport === 'nfl') },
    { sport: 'nhl', constName: 'NHL_TEAMS', source: MANIFEST_SOURCES.find(item => item.sport === 'nhl') },
    { sport: 'college-football', constName: 'COLLEGE_FOOTBALL_TEAMS', source: { ...COLLEGE_SOURCES['college-football'], sport: 'college-football' } },
    { sport: 'college-basketball', constName: 'COLLEGE_BASKETBALL_TEAMS', source: { ...COLLEGE_SOURCES['college-basketball'], sport: 'college-basketball' } },
    ...API_SOURCES.map(source => ({ sport: source.sport, constName: source.constName, source: { ...source, slugSuffix: source.slugSuffix } })),
  ]

  const datasets = {}
  for (const def of datasetDefs) {
    datasets[def.constName] = buildDataset(def.sport, def.source, manifests[def.sport])
  }

  const lines = [
    '// Auto-generated by scripts/build-league-team-data.js — do not edit by hand.',
    "import type { TeamColor } from './teamData'",
    '',
    `export type LeagueTeamSport = ${datasetDefs.map(def => `'${def.sport}'`).join(' | ')}`,
    '',
    'export interface LeagueTeam {',
    '  id: string',
    '  name: string',
    '  slug: string',
    '  logo: string',
    '  colors: TeamColor[]',
    '}',
    '',
  ]
  for (const def of datasetDefs) {
    lines.push(`export const ${def.constName}: LeagueTeam[] = [`)
    lines.push(...datasets[def.constName].map(tsEntry))
    lines.push(']')
    lines.push('')
  }
  lines.push('export const ALL_LEAGUE_TEAMS: LeagueTeam[] = [')
  for (const def of datasetDefs) lines.push(`  ...${def.constName},`)
  lines.push(']')
  lines.push('')
  const output = lines.join('\n')
  fs.writeFileSync(path.join(ROOT, 'src/lib/leagueTeamData.ts'), output, 'utf8')
  for (const def of datasetDefs) {
    console.log(`Wrote ${datasets[def.constName].length} ${def.sport} teams (${def.constName})`)
  }
  console.log(`Wrote ${Object.values(datasets).reduce((sum, rows) => sum + rows.length, 0)} league teams to src/lib/leagueTeamData.ts`)
}

main().catch(err => { console.error(err); process.exit(1) })
