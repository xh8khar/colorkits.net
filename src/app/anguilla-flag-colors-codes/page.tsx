import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('anguilla')!

export const metadata: Metadata = {
  title: "Anguilla Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "The Anguilla flag in exact numbers: #020266, #ffffff, #ce0202, #000000, #9acefe. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  alternates: { canonical: '/anguilla-flag-colors-codes/' },
  keywords: ["anguilla flag colors","anguilla flag color codes","anguilla flag hex","anguilla flag rgb","flag colors","flag color codes"],
  openGraph: {
    images: [{ url: 'https://img.singhs.com.np/country/anguilla.png', width: 1200, height: 630, alt: 'Flag of Anguilla' }],
    siteName: 'ColorKits',
    locale: 'en_US',
    title: "Anguilla Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Anguilla flag in exact numbers: #020266, #ffffff, #ce0202, #000000, #9acefe. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
    url: `${SITE_URL}/anguilla-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    images: ['https://img.singhs.com.np/country/anguilla.png'],
    card: 'summary_large_image',
    title: "Anguilla Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Anguilla flag in exact numbers: #020266, #ffffff, #ce0202, #000000, #9acefe. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('anguilla')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/anguilla-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Anguilla Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "The Anguilla flag in exact numbers: #020266, #ffffff, #ce0202, #000000, #9acefe. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Anguilla`,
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
        { '@type': 'ListItem', position: 3, name: "Anguilla Flag Colors & Codes", item: pageUrl },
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
