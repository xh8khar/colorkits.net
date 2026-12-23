import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('iraq')!

export const metadata: Metadata = {
  title: "Iraq Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "The Iraq flag in exact numbers: #000000, #ffffff, #ce1127, #fdaab1, #bf3a44. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  alternates: { canonical: '/iraq-flag-colors-codes/' },
  keywords: ["iraq flag colors","iraq flag color codes","iraq flag hex","iraq flag rgb","flag colors","flag color codes"],
  openGraph: {
    images: [{ url: 'https://img.singhs.com.np/country/iraq.png', width: 1200, height: 630, alt: 'Flag of Iraq' }],
    siteName: 'ColorKits',
    locale: 'en_US',
    title: "Iraq Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Iraq flag in exact numbers: #000000, #ffffff, #ce1127, #fdaab1, #bf3a44. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
    url: `${SITE_URL}/iraq-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    images: ['https://img.singhs.com.np/country/iraq.png'],
    card: 'summary_large_image',
    title: "Iraq Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Iraq flag in exact numbers: #000000, #ffffff, #ce1127, #fdaab1, #bf3a44. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('iraq')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/iraq-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Iraq Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "The Iraq flag in exact numbers: #000000, #ffffff, #ce1127, #fdaab1, #bf3a44. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Iraq`,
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
        { '@type': 'ListItem', position: 3, name: "Iraq Flag Colors & Codes", item: pageUrl },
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
