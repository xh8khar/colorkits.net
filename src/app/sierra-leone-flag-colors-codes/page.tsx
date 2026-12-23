import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('sierra_leone')!

export const metadata: Metadata = {
  title: "Sierra Leone Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "The Sierra Leone flag in exact numbers: #0fb63c, #0672c4, #fefffc, #000000. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  alternates: { canonical: '/sierra-leone-flag-colors-codes/' },
  keywords: ["sierra leone flag colors","sierra leone flag color codes","sierra leone flag hex","sierra leone flag rgb","flag colors","flag color codes"],
  openGraph: {
    images: [{ url: 'https://img.singhs.com.np/country/sierra_leone.png', width: 1200, height: 630, alt: 'Flag of Sierra Leone' }],
    siteName: 'ColorKits',
    locale: 'en_US',
    title: "Sierra Leone Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Sierra Leone flag in exact numbers: #0fb63c, #0672c4, #fefffc, #000000. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
    url: `${SITE_URL}/sierra-leone-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    images: ['https://img.singhs.com.np/country/sierra_leone.png'],
    card: 'summary_large_image',
    title: "Sierra Leone Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Sierra Leone flag in exact numbers: #0fb63c, #0672c4, #fefffc, #000000. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('sierra_leone')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/sierra-leone-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Sierra Leone Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "The Sierra Leone flag in exact numbers: #0fb63c, #0672c4, #fefffc, #000000. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Sierra Leone`,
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
        { '@type': 'ListItem', position: 3, name: "Sierra Leone Flag Colors & Codes", item: pageUrl },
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
