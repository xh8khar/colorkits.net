import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('new_caledonia')!

export const metadata: Metadata = {
  title: "New Caledonia Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "The New Caledonia flag in exact numbers: #0033ab, #009959, #ed2e38, #f5e814, #000000. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  alternates: { canonical: '/new-caledonia-flag-colors-codes/' },
  keywords: ["new caledonia flag colors","new caledonia flag color codes","new caledonia flag hex","new caledonia flag rgb","flag colors","flag color codes"],
  openGraph: {
    images: [{ url: 'https://img.singhs.com.np/country/new_caledonia.png', width: 1200, height: 630, alt: 'Flag of New Caledonia' }],
    siteName: 'ColorKits',
    locale: 'en_US',
    title: "New Caledonia Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The New Caledonia flag in exact numbers: #0033ab, #009959, #ed2e38, #f5e814, #000000. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
    url: `${SITE_URL}/new-caledonia-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    images: ['https://img.singhs.com.np/country/new_caledonia.png'],
    card: 'summary_large_image',
    title: "New Caledonia Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The New Caledonia flag in exact numbers: #0033ab, #009959, #ed2e38, #f5e814, #000000. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('new_caledonia')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/new-caledonia-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "New Caledonia Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "The New Caledonia flag in exact numbers: #0033ab, #009959, #ed2e38, #f5e814, #000000. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of New Caledonia`,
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
        { '@type': 'ListItem', position: 3, name: "New Caledonia Flag Colors & Codes", item: pageUrl },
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
