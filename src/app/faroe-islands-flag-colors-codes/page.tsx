import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('faroe_islands')!

export const metadata: Metadata = {
  title: "Faroe Islands Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "The Faroe Islands flag in exact numbers: #ffffff, #ef2b2d, #0072c6, #000000, #75507d. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  alternates: { canonical: '/faroe-islands-flag-colors-codes/' },
  keywords: ["faroe islands flag colors","faroe islands flag color codes","faroe islands flag hex","faroe islands flag rgb","flag colors","flag color codes"],
  openGraph: {
    images: [{ url: 'https://img.singhs.com.np/country/faroe_islands.png', width: 1200, height: 630, alt: 'Flag of Faroe Islands' }],
    siteName: 'ColorKits',
    locale: 'en_US',
    title: "Faroe Islands Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Faroe Islands flag in exact numbers: #ffffff, #ef2b2d, #0072c6, #000000, #75507d. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
    url: `${SITE_URL}/faroe-islands-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    images: ['https://img.singhs.com.np/country/faroe_islands.png'],
    card: 'summary_large_image',
    title: "Faroe Islands Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Faroe Islands flag in exact numbers: #ffffff, #ef2b2d, #0072c6, #000000, #75507d. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('faroe_islands')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/faroe-islands-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Faroe Islands Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "The Faroe Islands flag in exact numbers: #ffffff, #ef2b2d, #0072c6, #000000, #75507d. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Faroe Islands`,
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
        { '@type': 'ListItem', position: 3, name: "Faroe Islands Flag Colors & Codes", item: pageUrl },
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
