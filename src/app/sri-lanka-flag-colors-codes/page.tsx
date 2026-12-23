import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('sri_lanka')!

export const metadata: Metadata = {
  title: "Sri Lanka Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "The Sri Lanka flag in exact numbers: #a51e39, #ffd500, #008000, #ec8721, #000000. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  alternates: { canonical: '/sri-lanka-flag-colors-codes/' },
  keywords: ["sri lanka flag colors","sri lanka flag color codes","sri lanka flag hex","sri lanka flag rgb","flag colors","flag color codes"],
  openGraph: {
    images: [{ url: 'https://img.singhs.com.np/country/sri_lanka.png', width: 1200, height: 630, alt: 'Flag of Sri Lanka' }],
    siteName: 'ColorKits',
    locale: 'en_US',
    title: "Sri Lanka Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Sri Lanka flag in exact numbers: #a51e39, #ffd500, #008000, #ec8721, #000000. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
    url: `${SITE_URL}/sri-lanka-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    images: ['https://img.singhs.com.np/country/sri_lanka.png'],
    card: 'summary_large_image',
    title: "Sri Lanka Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Sri Lanka flag in exact numbers: #a51e39, #ffd500, #008000, #ec8721, #000000. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('sri_lanka')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/sri-lanka-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Sri Lanka Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "The Sri Lanka flag in exact numbers: #a51e39, #ffd500, #008000, #ec8721, #000000. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Sri Lanka`,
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
        { '@type': 'ListItem', position: 3, name: "Sri Lanka Flag Colors & Codes", item: pageUrl },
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
