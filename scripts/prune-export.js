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

// Cloudflare Pages counts every file in out/ toward its 20,000-file limit.
// Next.js writes per-route RSC segment payloads (__next.*.txt) next to every
// index.html. Client navigation only needs index.txt, so remove all segment
// payloads across the entire export.
let removed = 0
function pruneDir(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      pruneDir(full)
    } else if (entry.name.startsWith('__next.') && entry.name.endsWith('.txt')) {
      fs.unlinkSync(full)
      removed++
    }
  }
}
pruneDir(outDir)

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
