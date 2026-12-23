import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('azerbaijan')!

export const metadata: Metadata = {
  title: "Azerbaijan Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "The Azerbaijan flag in exact numbers: #0094c2, #2fb457, #ed174c, #000000, #ffffff. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  alternates: { canonical: '/azerbaijan-flag-colors-codes/' },
  keywords: ["azerbaijan flag colors","azerbaijan flag color codes","azerbaijan flag hex","azerbaijan flag rgb","flag colors","flag color codes"],
  openGraph: {
    images: [{ url: 'https://img.singhs.com.np/country/azerbaijan.png', width: 1200, height: 630, alt: 'Flag of Azerbaijan' }],
    siteName: 'ColorKits',
    locale: 'en_US',
    title: "Azerbaijan Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Azerbaijan flag in exact numbers: #0094c2, #2fb457, #ed174c, #000000, #ffffff. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
    url: `${SITE_URL}/azerbaijan-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    images: ['https://img.singhs.com.np/country/azerbaijan.png'],
    card: 'summary_large_image',
    title: "Azerbaijan Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Azerbaijan flag in exact numbers: #0094c2, #2fb457, #ed174c, #000000, #ffffff. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('azerbaijan')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/azerbaijan-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Azerbaijan Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "The Azerbaijan flag in exact numbers: #0094c2, #2fb457, #ed174c, #000000, #ffffff. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Azerbaijan`,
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
        { '@type': 'ListItem', position: 3, name: "Azerbaijan Flag Colors & Codes", item: pageUrl },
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
