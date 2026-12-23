import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('luxembourg')!

export const metadata: Metadata = {
  title: "Luxembourg Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "The Luxembourg flag in exact numbers: #ffffff, #fb1e04, #0099ff, #000000, #b2dfff. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  alternates: { canonical: '/luxembourg-flag-colors-codes/' },
  keywords: ["luxembourg flag colors","luxembourg flag color codes","luxembourg flag hex","luxembourg flag rgb","flag colors","flag color codes"],
  openGraph: {
    images: [{ url: 'https://img.singhs.com.np/country/luxembourg.png', width: 1200, height: 630, alt: 'Flag of Luxembourg' }],
    siteName: 'ColorKits',
    locale: 'en_US',
    title: "Luxembourg Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Luxembourg flag in exact numbers: #ffffff, #fb1e04, #0099ff, #000000, #b2dfff. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
    url: `${SITE_URL}/luxembourg-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    images: ['https://img.singhs.com.np/country/luxembourg.png'],
    card: 'summary_large_image',
    title: "Luxembourg Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Luxembourg flag in exact numbers: #ffffff, #fb1e04, #0099ff, #000000, #b2dfff. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('luxembourg')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/luxembourg-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Luxembourg Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "The Luxembourg flag in exact numbers: #ffffff, #fb1e04, #0099ff, #000000, #b2dfff. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Luxembourg`,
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
        { '@type': 'ListItem', position: 3, name: "Luxembourg Flag Colors & Codes", item: pageUrl },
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
