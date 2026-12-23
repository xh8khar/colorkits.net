#!/usr/bin/env node
// Cloudflare Pages allows at most 20,000 files per deployment.
// Next.js 16 static export writes per-route RSC segment payloads
// (__next.*.txt) alongside index.html/index.txt. Client navigation still
// works from index.txt, so drop only the segment payloads after the build.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const fs = require('fs')
// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require('path')

const outDir = path.join(__dirname, '..', 'out')
const teamDataPaths = [
  path.join(__dirname, '..', 'src', 'lib', 'teamData.ts'),
  path.join(__dirname, '..', 'src', 'lib', 'cricketData.ts'),
  path.join(__dirname, '..', 'src', 'lib', 'leagueTeamData.ts'),
]
const companyDataPath = path.join(__dirname, '..', 'src', 'lib', 'companyData.ts')

if (!fs.existsSync(outDir)) {
  console.error('out/ not found — run next build first')
  process.exit(1)
}

// Only team pages need pruning to stay under the limit; keep segment
// payloads for the rest of the site so their prefetches stay fast.
const teamSlugs = new Set(
  teamDataPaths.flatMap(file =>
    [...fs.readFileSync(file, 'utf8').matchAll(/slug: '([^']+)'/g)].map(m => m[1])
  )
)
const companySlugs = [...fs.readFileSync(companyDataPath, 'utf8').matchAll(/slug: '([^']+)'/g)].map(m => m[1])

let removed = 0
function pruneRouteDir(dir) {
  if (!fs.existsSync(dir)) return
  for (const entry of fs.readdirSync(dir)) {
    if (entry.startsWith('__next.') && entry.endsWith('.txt')) {
      fs.unlinkSync(path.join(dir, entry))
      removed++
    }
  }
}
for (const slug of teamSlugs) pruneRouteDir(path.join(outDir, slug))
for (const slug of companySlugs) pruneRouteDir(path.join(outDir, 'company-logos', slug))

let total = 0
function count(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) count(full)
    else total++
  }
}
count(outDir)
console.log(`prune-export: removed ${removed} team segment files; ${total} files remain in out/`)
