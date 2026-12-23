import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('south_korea')!

export const metadata: Metadata = {
  title: "South Korea Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "The South Korea flag in exact numbers: #fafafa, #5a5c5d, #1e4384, #ce2028, #010101. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  alternates: { canonical: '/south-korea-flag-colors-codes/' },
  keywords: ["south korea flag colors","south korea flag color codes","south korea flag hex","south korea flag rgb","flag colors","flag color codes"],
  openGraph: {
    images: [{ url: 'https://img.singhs.com.np/country/south_korea.png', width: 1200, height: 630, alt: 'Flag of South Korea' }],
    siteName: 'ColorKits',
    locale: 'en_US',
    title: "South Korea Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The South Korea flag in exact numbers: #fafafa, #5a5c5d, #1e4384, #ce2028, #010101. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
    url: `${SITE_URL}/south-korea-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    images: ['https://img.singhs.com.np/country/south_korea.png'],
    card: 'summary_large_image',
    title: "South Korea Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The South Korea flag in exact numbers: #fafafa, #5a5c5d, #1e4384, #ce2028, #010101. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('south_korea')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/south-korea-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "South Korea Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "The South Korea flag in exact numbers: #fafafa, #5a5c5d, #1e4384, #ce2028, #010101. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of South Korea`,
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
        { '@type': 'ListItem', position: 3, name: "South Korea Flag Colors & Codes", item: pageUrl },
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
