import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('lebanon')!

export const metadata: Metadata = {
  title: "Lebanon Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "The Lebanon flag in exact numbers: #d32329, #ffffff, #007825, #000000, #e78184. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  alternates: { canonical: '/lebanon-flag-colors-codes/' },
  keywords: ["lebanon flag colors","lebanon flag color codes","lebanon flag hex","lebanon flag rgb","flag colors","flag color codes"],
  openGraph: {
    images: [{ url: 'https://img.singhs.com.np/country/lebanon.png', width: 1200, height: 630, alt: 'Flag of Lebanon' }],
    siteName: 'ColorKits',
    locale: 'en_US',
    title: "Lebanon Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Lebanon flag in exact numbers: #d32329, #ffffff, #007825, #000000, #e78184. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
    url: `${SITE_URL}/lebanon-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    images: ['https://img.singhs.com.np/country/lebanon.png'],
    card: 'summary_large_image',
    title: "Lebanon Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Lebanon flag in exact numbers: #d32329, #ffffff, #007825, #000000, #e78184. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('lebanon')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/lebanon-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Lebanon Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "The Lebanon flag in exact numbers: #d32329, #ffffff, #007825, #000000, #e78184. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Lebanon`,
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
        { '@type': 'ListItem', position: 3, name: "Lebanon Flag Colors & Codes", item: pageUrl },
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
