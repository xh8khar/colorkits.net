import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('guinea_bissau')!

export const metadata: Metadata = {
  title: "Guinea Bissau Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "The Guinea Bissau flag in exact numbers: #ffff00, #008400, #d70f00, #000000. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  alternates: { canonical: '/guinea-bissau-flag-colors-codes/' },
  keywords: ["guinea bissau flag colors","guinea bissau flag color codes","guinea bissau flag hex","guinea bissau flag rgb","flag colors","flag color codes"],
  openGraph: {
    images: [{ url: 'https://img.singhs.com.np/country/guinea_bissau.png', width: 1200, height: 630, alt: 'Flag of Guinea Bissau' }],
    siteName: 'ColorKits',
    locale: 'en_US',
    title: "Guinea Bissau Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Guinea Bissau flag in exact numbers: #ffff00, #008400, #d70f00, #000000. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
    url: `${SITE_URL}/guinea-bissau-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    images: ['https://img.singhs.com.np/country/guinea_bissau.png'],
    card: 'summary_large_image',
    title: "Guinea Bissau Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Guinea Bissau flag in exact numbers: #ffff00, #008400, #d70f00, #000000. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('guinea_bissau')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/guinea-bissau-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Guinea Bissau Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "The Guinea Bissau flag in exact numbers: #ffff00, #008400, #d70f00, #000000. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Guinea Bissau`,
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
        { '@type': 'ListItem', position: 3, name: "Guinea Bissau Flag Colors & Codes", item: pageUrl },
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
