#!/usr/bin/env node
/**
 * One-off SEO repair:
 *  - strips duplicated "| ColorKits" from page titles (root layout adds brand once)
 *  - adds per-page rel=canonical (root layout previously canonicalised every page to "/")
 *  - adds openGraph url per tool page
 *  - replaces generic visible tool descriptions with the specific metadata first sentence
 *  - adds canonical to static pages
 */
const fs = require('fs')
const path = require('path')

const APP = path.join(__dirname, '..', 'src', 'app')
const SITE = 'https://www.colorkits.net'

function firstSentence(text) {
  const idx = text.indexOf('. ')
  return idx === -1 ? text.trim() : text.slice(0, idx + 1).trim()
}

function escapeAttr(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
}

let toolPages = 0
let clientPages = 0

for (const dir of fs.readdirSync(APP)) {
  const pagePath = path.join(APP, dir, 'page.tsx')
  const clientPath = path.join(APP, dir, 'ToolPageClient.tsx')
  if (!fs.existsSync(pagePath) || !fs.existsSync(clientPath)) continue

  let content = fs.readFileSync(pagePath, 'utf8')
  const descMatch = content.match(/^\s*description: '((?:[^'\\]|\\.)*)',/m)
  const description = descMatch ? descMatch[1] : ''

  // Title: let the root template append " | ColorKits" exactly once
  content = content.replace(
    /(^\s*title: )'((?:[^'\\]|\\.)*)',/m,
    (_, prefix, title) => `${prefix}'${title.replace(/ \| ColorKits$/, '')}',`
  )

  // OG / Twitter titles keep the brand, but only once
  content = content.replace(
    /^(\s{4}title: )'((?:[^'\\]|\\.)*)',/gm,
    (_, prefix, title) => {
      const clean = title.replace(/ \| ColorKits$/, '')
      return `${prefix}'${clean} | ColorKits',`
    }
  )

  if (!content.includes('alternates:')) {
    content = content.replace(
      /(^\s*description: '(?:[^'\\]|\\.)*',\n)/m,
      `$1  alternates: { canonical: '/${dir}/' },\n`
    )
  }

  if (!/openGraph:\s*\{\n\s*url:/.test(content)) {
    content = content.replace(
      /(openGraph: \{\n)/,
      `$1    url: '${SITE}/${dir}/',\n`
    )
  }

  fs.writeFileSync(pagePath, content, 'utf8')
  toolPages++

  // Visible tool description used to be the same template sentence on all 300 pages
  if (description) {
    let client = fs.readFileSync(clientPath, 'utf8')
    const visible = escapeAttr(firstSentence(description))
    const next = client.replace(/description="[^"]*"/, `description="${visible}"`)
    if (next !== client) {
      fs.writeFileSync(clientPath, next, 'utf8')
      clientPages++
    }
  }
}

const staticPages = ['about', 'contact', 'privacy', 'terms', 'cookies', 'disclaimer', 'blog', 'learn']
for (const dir of staticPages) {
  const pagePath = path.join(APP, dir, 'page.tsx')
  if (!fs.existsSync(pagePath)) continue
  let content = fs.readFileSync(pagePath, 'utf8')
  if (content.includes('alternates:')) continue
  if (/export const metadata: Metadata = \{/.test(content)) {
    content = content.replace(
      /(export const metadata: Metadata = \{\n)/,
      `$1  alternates: { canonical: '/${dir}/' },\n`
    )
    fs.writeFileSync(pagePath, content, 'utf8')
  }
}

// Dynamic blog / learn routes
for (const [dir, base] of [['blog', '/blog'], ['learn', '/learn']]) {
  const pagePath = path.join(APP, dir, '[slug]', 'page.tsx')
  if (!fs.existsSync(pagePath)) continue
  let content = fs.readFileSync(pagePath, 'utf8')
  if (!content.includes('alternates:')) {
    content = content.replace(
      /(\n\s*return \{\n)/,
      `$1    alternates: { canonical: \`${base}/\${post.slug}/\` },\n`
    )
  }
  fs.writeFileSync(pagePath, content, 'utf8')
}

console.log(`Tool pages updated: ${toolPages}, visible descriptions updated: ${clientPages}`)
