#!/usr/bin/env node
/**
 * Fetches every cricket team logo from https://img.singhs.com.np/cricket/{id}.png,
 * extracts the dominant team colors, and writes src/lib/cricketData.ts.
 *
 * Run: node scripts/fetch-cricket-palettes.js
 */
// eslint-disable-next-line @typescript-eslint/no-require-imports
const fs = require('fs')
// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require('path')
// eslint-disable-next-line @typescript-eslint/no-require-imports
const zlib = require('zlib')

const CRICKET_BASE = 'https://img.singhs.com.np/cricket/'

const CRICKET_NAMES = ["abudhabi", "adelaidestrikers", "afghanistan", "argentina", "australia", "australiawomen", "austria", "b-lovekandy", "bahamas", "bahrain", "balochistan", "bangladesh", "bangladeshwomen", "barbados", "barbadosroyals", "bbl-lgo", "belgium", "belize", "bermuda", "biratnagarkings", "birminghamphoenix", "botswana", "brisbaneheat", "bulgaria", "canada", "canadawomen", "caymanislands", "chattogramchallengers", "chennaisuperkings", "china", "chittagongvikings", "chitwanrhinos", "colombokings", "colombostrikers", "comillavictorians", "croatia", "cyprus", "czechrepublic", "dambullaaura", "delhicapitals", "denmark", "derbyshire", "desertvipers", "dhakacapitals", "dolphins", "dubai", "dubaicapitals", "durbansupergiants", "durham", "egypt", "england", "englandwomen", "essex", "estonia", "eswatini", "falcons", "fiji", "finland", "france", "gallemarvels", "galletitans", "germany", "ghana", "glamorgan", "gloucestershire", "greece", "guernsey", "gujarattitans", "gulfgiants", "guyana", "guyanaamazonwarriors", "hampshire", "hbl-psl", "hobarthurricanes", "hongkong", "hongkongwomen", "hungary", "hyderabadkingsmen", "icc-n-lgo", "india", "ipl", "ireland", "irelandwomen", "islamabadunited", "isleofman", "italy", "jaffnastallions", "jamaica", "jamaicatallawahs", "janakpurbolts", "japan", "jersey", "joburgsuperkings", "kandyfalcons", "kandywarriors", "karachikings", "karnaliyaks", "kathmandugurkhas", "kent", "kenya", "khulnatigers", "khyberpakhtunkhwa", "knightriders", "kolkataknightriders", "kuwait", "lahoreqalandars", "lancashire", "leicestershire", "lions", "londonspirit", "losangelesknightriders", "lucknowsupergiants", "lumbinilions", "luxembourg", "malawi", "malaysia", "malaysiawomen", "mali", "malta", "manchesteroriginals", "melbournerenegades", "melbournestars", "middlesex", "mozambique", "multansultans", "mumbaiindians", "namibia", "namibiawomen", "nepal", "netherlands", "netherlandswomen", "newzealand", "newzealandwomen", "nigeria", "northamptonshire", "northern", "northernsuperchargers", "norway", "nottinghamshire", "oman", "omanwomen", "otagovolts", "ovalinvincibles", "paarlroyals", "pakistan", "pakistanwomen", "panama", "papuanewguinea", "papuanewguineawomen", "perthscorchers", "peshawarzalmi", "pokharaavengers", "poland", "portugal", "pretoriacapitals", "punjabkings", "qatar", "rajasthanroyals", "rangpurriders", "romania", "royalchallengersbangalore", "rwanda", "sanfranciscounicorns", "saudiarabia", "scotland", "scotlandwomen", "seattleorcas", "serbia", "sharjahwarriors", "sierraleone", "sindh", "singapore", "somerset", "southafrica", "southafricawomen", "spain", "srilanka", "srilankawomen", "stkittsandnevispatriots", "stluciazouks", "strr-lgo", "sudurpaschimroyals", "sunriserseasterncape", "sunrisershyderabad", "surrey", "sussex", "sweden", "switzerland", "sydneysixers", "sydneythunder", "sylhetstrikers", "tanzania", "texassuperkings", "thailandwomen", "titans", "trentrockets", "trinbagoknightriders", "trinidad", "turkey", "uae", "uganda", "ugandawomen", "usa", "warriors", "warwickshire", "washingtonfreedom", "wbbl-lgo", "welshfire", "westernprovince", "westindies", "westindieswomen", "worcestershire", "worldxi", "yorkshire", "zimbabwe", "zimbabwewomen"];

const CRICKET_DISPLAY_NAMES = {
  'abudhabi': 'Abu Dhabi',
  'adelaidestrikers': 'Adelaide Strikers',
  'afghanistan': 'Afghanistan',
  'argentina': 'Argentina',
  'australia': 'Australia',
  'australiawomen': 'Australia Women',
  'austria': 'Austria',
  'b-lovekandy': 'B-Love Kandy',
  'bahamas': 'Bahamas',
  'bahrain': 'Bahrain',
  'balochistan': 'Balochistan',
  'bangladesh': 'Bangladesh',
  'bangladeshwomen': 'Bangladesh Women',
  'barbados': 'Barbados',
  'barbadosroyals': 'Barbados Royals',
  'bbl-lgo': 'BBL',
  'belgium': 'Belgium',
  'belize': 'Belize',
  'bermuda': 'Bermuda',
  'biratnagarkings': 'Biratnagar Kings',
  'birminghamphoenix': 'Birmingham Phoenix',
  'botswana': 'Botswana',
  'brisbaneheat': 'Brisbane Heat',
  'bulgaria': 'Bulgaria',
  'canada': 'Canada',
  'canadawomen': 'Canada Women',
  'caymanislands': 'Cayman Islands',
  'chattogramchallengers': 'Chattogram Challengers',
  'chennaisuperkings': 'Chennai Super Kings',
  'china': 'China',
  'chittagongvikings': 'Chittagong Vikings',
  'chitwanrhinos': 'Chitwan Rhinos',
  'colombokings': 'Colombo Kings',
  'colombostrikers': 'Colombo Strikers',
  'comillavictorians': 'Comilla Victorians',
  'croatia': 'Croatia',
  'cyprus': 'Cyprus',
  'czechrepublic': 'Czech Republic',
  'dambullaaura': 'Dambulla Aura',
  'delhicapitals': 'Delhi Capitals',
  'denmark': 'Denmark',
  'derbyshire': 'Derbyshire',
  'desertvipers': 'Desert Vipers',
  'dhakacapitals': 'Dhaka Capitals',
  'dolphins': 'Dolphins',
  'dubai': 'Dubai',
  'dubaicapitals': 'Dubai Capitals',
  'durbansupergiants': 'Durban Super Giants',
  'durham': 'Durham',
  'egypt': 'Egypt',
  'england': 'England',
  'englandwomen': 'England Women',
  'essex': 'Essex',
  'estonia': 'Estonia',
  'eswatini': 'Eswatini',
  'falcons': 'Falcons',
  'fiji': 'Fiji',
  'finland': 'Finland',
  'france': 'France',
  'gallemarvels': 'Galle Marvels',
  'galletitans': 'Galle Titans',
  'germany': 'Germany',
  'ghana': 'Ghana',
  'glamorgan': 'Glamorgan',
  'gloucestershire': 'Gloucestershire',
  'greece': 'Greece',
  'guernsey': 'Guernsey',
  'gujarattitans': 'Gujarat Titans',
  'gulfgiants': 'Gulf Giants',
  'guyana': 'Guyana',
  'guyanaamazonwarriors': 'Guyana Amazon Warriors',
  'hampshire': 'Hampshire',
  'hbl-psl': 'HBL PSL',
  'hobarthurricanes': 'Hobart Hurricanes',
  'hongkong': 'Hong Kong',
  'hongkongwomen': 'Hong Kong Women',
  'hungary': 'Hungary',
  'hyderabadkingsmen': 'Hyderabad Kingsmen',
  'icc-n-lgo': 'International Cricket Council',
  'india': 'India',
  'ipl': 'IPL',
  'ireland': 'Ireland',
  'irelandwomen': 'Ireland Women',
  'islamabadunited': 'Islamabad United',
  'isleofman': 'Isle of Man',
  'italy': 'Italy',
  'jaffnastallions': 'Jaffna Stallions',
  'jamaica': 'Jamaica',
  'jamaicatallawahs': 'Jamaica Tallawahs',
  'janakpurbolts': 'Janakpur Bolts',
  'japan': 'Japan',
  'jersey': 'Jersey',
  'joburgsuperkings': 'Joburg Super Kings',
  'kandyfalcons': 'Kandy Falcons',
  'kandywarriors': 'Kandy Warriors',
  'karachikings': 'Karachi Kings',
  'karnaliyaks': 'Karnali Yaks',
  'kathmandugurkhas': 'Kathmandu Gurkhas',
  'kent': 'Kent',
  'kenya': 'Kenya',
  'khulnatigers': 'Khulna Tigers',
  'khyberpakhtunkhwa': 'Khyber Pakhtunkhwa',
  'knightriders': 'Knight Riders',
  'kolkataknightriders': 'Kolkata Knight Riders',
  'kuwait': 'Kuwait',
  'lahoreqalandars': 'Lahore Qalandars',
  'lancashire': 'Lancashire',
  'leicestershire': 'Leicestershire',
  'lions': 'Lions',
  'londonspirit': 'London Spirit',
  'losangelesknightriders': 'Los Angeles Knight Riders',
  'lucknowsupergiants': 'Lucknow Super Giants',
  'lumbinilions': 'Lumbini Lions',
  'luxembourg': 'Luxembourg',
  'malawi': 'Malawi',
  'malaysia': 'Malaysia',
  'malaysiawomen': 'Malaysia Women',
  'mali': 'Mali',
  'malta': 'Malta',
  'manchesteroriginals': 'Manchester Originals',
  'melbournerenegades': 'Melbourne Renegades',
  'melbournestars': 'Melbourne Stars',
  'middlesex': 'Middlesex',
  'mozambique': 'Mozambique',
  'multansultans': 'Multan Sultans',
  'mumbaiindians': 'Mumbai Indians',
  'namibia': 'Namibia',
  'namibiawomen': 'Namibia Women',
  'nepal': 'Nepal',
  'netherlands': 'Netherlands',
  'netherlandswomen': 'Netherlands Women',
  'newzealand': 'New Zealand',
  'newzealandwomen': 'New Zealand Women',
  'nigeria': 'Nigeria',
  'northamptonshire': 'Northamptonshire',
  'northern': 'Northern',
  'northernsuperchargers': 'Northern Superchargers',
  'norway': 'Norway',
  'nottinghamshire': 'Nottinghamshire',
  'oman': 'Oman',
  'omanwomen': 'Oman Women',
  'otagovolts': 'Otago Volts',
  'ovalinvincibles': 'Oval Invincibles',
  'paarlroyals': 'Paarl Royals',
  'pakistan': 'Pakistan',
  'pakistanwomen': 'Pakistan Women',
  'panama': 'Panama',
  'papuanewguinea': 'Papua New Guinea',
  'papuanewguineawomen': 'Papua New Guinea Women',
  'perthscorchers': 'Perth Scorchers',
  'peshawarzalmi': 'Peshawar Zalmi',
  'pokharaavengers': 'Pokhara Avengers',
  'poland': 'Poland',
  'portugal': 'Portugal',
  'pretoriacapitals': 'Pretoria Capitals',
  'punjabkings': 'Punjab Kings',
  'qatar': 'Qatar',
  'rajasthanroyals': 'Rajasthan Royals',
  'rangpurriders': 'Rangpur Riders',
  'romania': 'Romania',
  'royalchallengersbangalore': 'Royal Challengers Bangalore',
  'rwanda': 'Rwanda',
  'sanfranciscounicorns': 'San Francisco Unicorns',
  'saudiarabia': 'Saudi Arabia',
  'scotland': 'Scotland',
  'scotlandwomen': 'Scotland Women',
  'seattleorcas': 'Seattle Orcas',
  'serbia': 'Serbia',
  'sharjahwarriors': 'Sharjah Warriors',
  'sierraleone': 'Sierra Leone',
  'sindh': 'Sindh',
  'singapore': 'Singapore',
  'somerset': 'Somerset',
  'southafrica': 'South Africa',
  'southafricawomen': 'South Africa Women',
  'spain': 'Spain',
  'srilanka': 'Sri Lanka',
  'srilankawomen': 'Sri Lanka Women',
  'stkittsandnevispatriots': 'St Kitts and Nevis Patriots',
  'stluciazouks': 'St Lucia Zouks',
  'strr-lgo': 'Star',
  'sudurpaschimroyals': 'Sudurpaschim Royals',
  'sunriserseasterncape': 'Sunrisers Eastern Cape',
  'sunrisershyderabad': 'Sunrisers Hyderabad',
  'surrey': 'Surrey',
  'sussex': 'Sussex',
  'sweden': 'Sweden',
  'switzerland': 'Switzerland',
  'sydneysixers': 'Sydney Sixers',
  'sydneythunder': 'Sydney Thunder',
  'sylhetstrikers': 'Sylhet Strikers',
  'tanzania': 'Tanzania',
  'texassuperkings': 'Texas Super Kings',
  'thailandwomen': 'Thailand Women',
  'titans': 'Titans',
  'trentrockets': 'Trent Rockets',
  'trinbagoknightriders': 'Trinbago Knight Riders',
  'trinidad': 'Trinidad',
  'turkey': 'Turkey',
  'uae': 'UAE',
  'uganda': 'Uganda',
  'ugandawomen': 'Uganda Women',
  'usa': 'USA',
  'warriors': 'Warriors',
  'warwickshire': 'Warwickshire',
  'washingtonfreedom': 'Washington Freedom',
  'wbbl-lgo': 'WBBL',
  'welshfire': 'Welsh Fire',
  'westernprovince': 'Western Province',
  'westindies': 'West Indies',
  'westindieswomen': 'West Indies Women',
  'worcestershire': 'Worcestershire',
  'worldxi': 'World XI',
  'yorkshire': 'Yorkshire',
  'zimbabwe': 'Zimbabwe',
  'zimbabwewomen': 'Zimbabwe Women',
}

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
  const entries = CRICKET_NAMES.map(id => {
    const name = CRICKET_DISPLAY_NAMES[id]
    if (!name) throw new Error(`Missing display name for cricket id: ${id}`)
    return [id, name]
  })
  console.log(`Fetching logos for ${entries.length} cricket teams…`)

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
            const res = await fetch(`${CRICKET_BASE}${id}.png`)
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
      const base = `${slugify(name)}-cricket-color-codes`
      let slug = base
      if (usedSlugs.has(slug) || existingDirs.has(slug)) slug = `${slugify(name)}-${slugify(id)}-cricket-color-codes`
      usedSlugs.add(slug)
      results[idx] = { id, name, slug, colors }
      done++
      if (done % 25 === 0) console.log(`  ${done}/${entries.length} processed`)
    }
  }
  await Promise.all(Array.from({ length: 12 }, worker))

  const sorted = results.filter(Boolean).sort((a, b) => a.name.localeCompare(b.name, 'en') || a.id.localeCompare(b.id))
  const lines = sorted.map(({ id, name, slug, colors }) => {
    const colorList = colors
      .map(hex => `{ hex: '${hex}', name: '${nearestName(hex).replace(/'/g, "\\'")}' }`)
      .join(', ')
    return `  { id: '${id}', name: ${JSON.stringify(name)}, slug: '${slug}', colors: [${colorList}] },`
  })

  const output = `// Auto-generated by scripts/fetch-cricket-palettes.js — do not edit by hand.
// Cricket team logos are served from ${CRICKET_BASE}<team-id>.png

import type { TeamColor } from './teamData'

export interface CricketTeam {
  id: string
  name: string
  slug: string
  colors: TeamColor[]
}

export const CRICKET_IMAGE_BASE = '${CRICKET_BASE}'

export function cricketImageUrl(id: string): string {
  return \`\${CRICKET_IMAGE_BASE}\${id}.png\`
}

export const CRICKET_TEAMS: CricketTeam[] = [
${lines.join('\n')}
]
`
  fs.writeFileSync(path.join(__dirname, '..', 'src/lib/cricketData.ts'), output, 'utf8')
  console.log(`Wrote ${sorted.length} cricket teams (${failed} failed) to src/lib/cricketData.ts`)
}

main().catch(err => { console.error(err); process.exit(1) })
