import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('papua_new_guinea')!

export const metadata: Metadata = {
  title: "Papua New Guinea Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "Papua New Guinea flag colors and color codes: #000000, #dc1e00, #ffd800, #ffffff. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  alternates: { canonical: '/papua-new-guinea-flag-colors-codes/' },
  keywords: ["papua new guinea flag colors","papua new guinea flag color codes","papua new guinea flag hex","papua new guinea flag rgb","flag colors","flag color codes"],
  openGraph: {
    title: "Papua New Guinea Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Papua New Guinea flag colors and color codes: #000000, #dc1e00, #ffd800, #ffffff. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
    url: `${SITE_URL}/papua-new-guinea-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Papua New Guinea Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Papua New Guinea flag colors and color codes: #000000, #dc1e00, #ffd800, #ffffff. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('papua_new_guinea')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/papua-new-guinea-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Papua New Guinea Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "Papua New Guinea flag colors and color codes: #000000, #dc1e00, #ffd800, #ffffff. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Papua New Guinea`,
      },
      isPartOf: {
        '@type': 'WebSite',
        name: 'ColorKits',
        url: `${SITE_URL}/`,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Country Flag Colors', item: `${SITE_URL}/country-flag-colors/` },
        { '@type': 'ListItem', position: 3, name: "Papua New Guinea Flag Colors & Codes", item: pageUrl },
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
