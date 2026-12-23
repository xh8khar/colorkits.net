import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('tanzania')!

export const metadata: Metadata = {
  title: "Tanzania Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "The Tanzania flag in exact numbers: #000000, #1eb53a, #00a3dd, #fcd116. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  alternates: { canonical: '/tanzania-flag-colors-codes/' },
  keywords: ["tanzania flag colors","tanzania flag color codes","tanzania flag hex","tanzania flag rgb","flag colors","flag color codes"],
  openGraph: {
    images: [{ url: 'https://img.singhs.com.np/country/tanzania.png', width: 1200, height: 630, alt: 'Flag of Tanzania' }],
    siteName: 'ColorKits',
    locale: 'en_US',
    title: "Tanzania Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Tanzania flag in exact numbers: #000000, #1eb53a, #00a3dd, #fcd116. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
    url: `${SITE_URL}/tanzania-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    images: ['https://img.singhs.com.np/country/tanzania.png'],
    card: 'summary_large_image',
    title: "Tanzania Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Tanzania flag in exact numbers: #000000, #1eb53a, #00a3dd, #fcd116. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('tanzania')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/tanzania-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Tanzania Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "The Tanzania flag in exact numbers: #000000, #1eb53a, #00a3dd, #fcd116. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Tanzania`,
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
        { '@type': 'ListItem', position: 3, name: "Tanzania Flag Colors & Codes", item: pageUrl },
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
