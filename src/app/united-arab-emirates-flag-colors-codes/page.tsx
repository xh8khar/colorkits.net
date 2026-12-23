import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('united_arab_emirates')!

export const metadata: Metadata = {
  title: "United Arab Emirates Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "The United Arab Emirates flag in exact numbers: #d71700, #ffffff, #000000. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  alternates: { canonical: '/united-arab-emirates-flag-colors-codes/' },
  keywords: ["united arab emirates flag colors","united arab emirates flag color codes","united arab emirates flag hex","united arab emirates flag rgb","flag colors","flag color codes"],
  openGraph: {
    images: [{ url: 'https://img.singhs.com.np/country/united_arab_emirates.png', width: 1200, height: 630, alt: 'Flag of United Arab Emirates' }],
    siteName: 'ColorKits',
    locale: 'en_US',
    title: "United Arab Emirates Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The United Arab Emirates flag in exact numbers: #d71700, #ffffff, #000000. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
    url: `${SITE_URL}/united-arab-emirates-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    images: ['https://img.singhs.com.np/country/united_arab_emirates.png'],
    card: 'summary_large_image',
    title: "United Arab Emirates Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The United Arab Emirates flag in exact numbers: #d71700, #ffffff, #000000. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('united_arab_emirates')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/united-arab-emirates-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "United Arab Emirates Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "The United Arab Emirates flag in exact numbers: #d71700, #ffffff, #000000. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of United Arab Emirates`,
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
        { '@type': 'ListItem', position: 3, name: "United Arab Emirates Flag Colors & Codes", item: pageUrl },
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
