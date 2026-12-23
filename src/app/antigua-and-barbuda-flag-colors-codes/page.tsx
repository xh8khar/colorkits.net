import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('antigua_and_barbuda')!

export const metadata: Metadata = {
  title: "Antigua and Barbuda Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "The Antigua and Barbuda flag in exact numbers: #ce1126, #000000, #0072c6, #ffffff, #fcd116. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  alternates: { canonical: '/antigua-and-barbuda-flag-colors-codes/' },
  keywords: ["antigua and barbuda flag colors","antigua and barbuda flag color codes","antigua and barbuda flag hex","antigua and barbuda flag rgb","flag colors","flag color codes"],
  openGraph: {
    images: [{ url: 'https://img.singhs.com.np/country/antigua_and_barbuda.png', width: 1200, height: 630, alt: 'Flag of Antigua and Barbuda' }],
    siteName: 'ColorKits',
    locale: 'en_US',
    title: "Antigua and Barbuda Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Antigua and Barbuda flag in exact numbers: #ce1126, #000000, #0072c6, #ffffff, #fcd116. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
    url: `${SITE_URL}/antigua-and-barbuda-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    images: ['https://img.singhs.com.np/country/antigua_and_barbuda.png'],
    card: 'summary_large_image',
    title: "Antigua and Barbuda Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Antigua and Barbuda flag in exact numbers: #ce1126, #000000, #0072c6, #ffffff, #fcd116. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('antigua_and_barbuda')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/antigua-and-barbuda-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Antigua and Barbuda Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "The Antigua and Barbuda flag in exact numbers: #ce1126, #000000, #0072c6, #ffffff, #fcd116. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Antigua and Barbuda`,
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
        { '@type': 'ListItem', position: 3, name: "Antigua and Barbuda Flag Colors & Codes", item: pageUrl },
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
