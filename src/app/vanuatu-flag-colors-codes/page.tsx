import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('vanuatu')!

export const metadata: Metadata = {
  title: "Vanuatu Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "The Vanuatu flag in exact numbers: #dd0000, #00883e, #000000, #fff500. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  alternates: { canonical: '/vanuatu-flag-colors-codes/' },
  keywords: ["vanuatu flag colors","vanuatu flag color codes","vanuatu flag hex","vanuatu flag rgb","flag colors","flag color codes"],
  openGraph: {
    images: [{ url: 'https://img.singhs.com.np/country/vanuatu.png', width: 1200, height: 630, alt: 'Flag of Vanuatu' }],
    siteName: 'ColorKits',
    locale: 'en_US',
    title: "Vanuatu Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Vanuatu flag in exact numbers: #dd0000, #00883e, #000000, #fff500. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
    url: `${SITE_URL}/vanuatu-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    images: ['https://img.singhs.com.np/country/vanuatu.png'],
    card: 'summary_large_image',
    title: "Vanuatu Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Vanuatu flag in exact numbers: #dd0000, #00883e, #000000, #fff500. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('vanuatu')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/vanuatu-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Vanuatu Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "The Vanuatu flag in exact numbers: #dd0000, #00883e, #000000, #fff500. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Vanuatu`,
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
        { '@type': 'ListItem', position: 3, name: "Vanuatu Flag Colors & Codes", item: pageUrl },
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
