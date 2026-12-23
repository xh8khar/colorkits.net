import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('british_virgin_islands')!

export const metadata: Metadata = {
  title: "British Virgin Islands Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "British Virgin Islands flag colors and color codes: #040464, #ffffff, #cc0404, #000000, #04642c. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  alternates: { canonical: '/british-virgin-islands-flag-colors-codes/' },
  keywords: ["british virgin islands flag colors","british virgin islands flag color codes","british virgin islands flag hex","british virgin islands flag rgb","flag colors","flag color codes"],
  openGraph: {
    title: "British Virgin Islands Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "British Virgin Islands flag colors and color codes: #040464, #ffffff, #cc0404, #000000, #04642c. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
    url: `${SITE_URL}/british-virgin-islands-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: "British Virgin Islands Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "British Virgin Islands flag colors and color codes: #040464, #ffffff, #cc0404, #000000, #04642c. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('british_virgin_islands')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/british-virgin-islands-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "British Virgin Islands Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "British Virgin Islands flag colors and color codes: #040464, #ffffff, #cc0404, #000000, #04642c. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of British Virgin Islands`,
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
        { '@type': 'ListItem', position: 3, name: "British Virgin Islands Flag Colors & Codes", item: pageUrl },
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
