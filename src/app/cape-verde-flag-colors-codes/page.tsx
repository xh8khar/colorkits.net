import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('cape_verde')!

export const metadata: Metadata = {
  title: "Cape Verde Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "The Cape Verde flag in exact numbers: #20209c, #ffffff, #db2b2b, #000000, #ffcc2a. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  alternates: { canonical: '/cape-verde-flag-colors-codes/' },
  keywords: ["cape verde flag colors","cape verde flag color codes","cape verde flag hex","cape verde flag rgb","flag colors","flag color codes"],
  openGraph: {
    images: [{ url: 'https://img.singhs.com.np/country/cape_verde.png', width: 1200, height: 630, alt: 'Flag of Cape Verde' }],
    siteName: 'ColorKits',
    locale: 'en_US',
    title: "Cape Verde Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Cape Verde flag in exact numbers: #20209c, #ffffff, #db2b2b, #000000, #ffcc2a. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
    url: `${SITE_URL}/cape-verde-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    images: ['https://img.singhs.com.np/country/cape_verde.png'],
    card: 'summary_large_image',
    title: "Cape Verde Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Cape Verde flag in exact numbers: #20209c, #ffffff, #db2b2b, #000000, #ffcc2a. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('cape_verde')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/cape-verde-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Cape Verde Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "The Cape Verde flag in exact numbers: #20209c, #ffffff, #db2b2b, #000000, #ffcc2a. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Cape Verde`,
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
        { '@type': 'ListItem', position: 3, name: "Cape Verde Flag Colors & Codes", item: pageUrl },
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
