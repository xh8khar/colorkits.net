#!/usr/bin/env node
/**
 * Generates one static page per country flag at /{country}-flag-colors-codes/,
 * e.g. /nepal-flag-colors-codes/. Each page is SSR/static HTML with metadata
 * and JSON-LD, and renders the shared interactive CountryFlagPage component.
 *
 * Run: node scripts/generate-country-flag-pages.js
 */
const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..')
const flagData = fs.readFileSync(path.join(root, 'src/lib/flagData.ts'), 'utf8')

const countries = [...flagData.matchAll(/\{ id: '([^']+)', name: '([^']+)', colors: \[(.*?)\] \},/g)].map(m => {
  const colors = [...m[3].matchAll(/hex: '(#[0-9a-f]{6})', name: '([^']+)'/g)].map(c => ({
    hex: c[1],
    name: c[2],
  }))
  return { id: m[1], name: m[2], colors }
})

if (countries.length === 0) throw new Error('No countries parsed from src/lib/flagData.ts')

const appDir = path.join(root, 'src/app')
let written = 0

for (const country of countries) {
  const slug = `${country.id.replace(/_/g, '-')}-flag-colors-codes`
  const dir = path.join(appDir, slug)
  fs.mkdirSync(dir, { recursive: true })

  const hexList = country.colors.map(c => c.hex).join(', ')
  const name = country.name
  const title = `${name} Flag Colors & Codes — HEX, RGB, HSL, CMYK`
  const description = `${name} flag colors and color codes: ${hexList}. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.`
  const metaTitle = `${name} Flag Colors & Codes — HEX, RGB, HSL | ColorKits`
  const keywords = [
    `${name.toLowerCase()} flag colors`,
    `${name.toLowerCase()} flag color codes`,
    `${name.toLowerCase()} flag hex`,
    `${name.toLowerCase()} flag rgb`,
    'flag colors',
    'flag color codes',
  ]

  const content = `import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('${country.id}')!

export const metadata: Metadata = {
  title: ${JSON.stringify(title)},
  description: ${JSON.stringify(description)},
  alternates: { canonical: '/${slug}/' },
  keywords: ${JSON.stringify(keywords)},
  openGraph: {
    title: ${JSON.stringify(metaTitle)},
    description: ${JSON.stringify(description)},
    url: \`\${SITE_URL}/${slug}/\`,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: ${JSON.stringify(metaTitle)},
    description: ${JSON.stringify(description)},
  },
}

export default function Page() {
  const related = getRelatedFlags('${country.id}')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = \`\${SITE_URL}/${slug}/\`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: ${JSON.stringify(title)},
      description: ${JSON.stringify(description)},
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: \`Flag of ${name}\`,
      },
      isPartOf: {
        '@type': 'WebSite',
        name: 'ColorKits',
        url: \`\${SITE_URL}/\`,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: \`\${SITE_URL}/\` },
        { '@type': 'ListItem', position: 2, name: 'Country Flag Colors', item: \`\${SITE_URL}/country-flag-colors/\` },
        { '@type': 'ListItem', position: 3, name: ${JSON.stringify(`${name} Flag Colors & Codes`)}, item: pageUrl },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map(item => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ]

  return (
    <>
      <CountryFlagPage country={country} related={related} />
      {jsonLd.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
    </>
  )
}
`
  fs.writeFileSync(path.join(dir, 'page.tsx'), content, 'utf8')
  written++
}

console.log(`Generated ${written} country flag pages under src/app/*-flag-colors-codes/`)
