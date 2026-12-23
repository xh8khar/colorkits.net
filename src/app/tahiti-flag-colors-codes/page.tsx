import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('tahiti')!

export const metadata: Metadata = {
  title: "Tahiti Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "The Tahiti flag in exact numbers: #ce1126, #ffffff, #000000, #ff9c10, #083d9c. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  alternates: { canonical: '/tahiti-flag-colors-codes/' },
  keywords: ["tahiti flag colors","tahiti flag color codes","tahiti flag hex","tahiti flag rgb","flag colors","flag color codes"],
  openGraph: {
    images: [{ url: 'https://img.singhs.com.np/country/tahiti.png', width: 1200, height: 630, alt: 'Flag of Tahiti' }],
    siteName: 'ColorKits',
    locale: 'en_US',
    title: "Tahiti Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Tahiti flag in exact numbers: #ce1126, #ffffff, #000000, #ff9c10, #083d9c. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
    url: `${SITE_URL}/tahiti-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    images: ['https://img.singhs.com.np/country/tahiti.png'],
    card: 'summary_large_image',
    title: "Tahiti Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Tahiti flag in exact numbers: #ce1126, #ffffff, #000000, #ff9c10, #083d9c. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('tahiti')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/tahiti-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Tahiti Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "The Tahiti flag in exact numbers: #ce1126, #ffffff, #000000, #ff9c10, #083d9c. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Tahiti`,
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
        { '@type': 'ListItem', position: 3, name: "Tahiti Flag Colors & Codes", item: pageUrl },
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
