import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('lesotho')!

export const metadata: Metadata = {
  title: "Lesotho Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "Lesotho flag colors and color codes: #ffffff, #00259b, #20944b, #000000, #8fc9a5. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  alternates: { canonical: '/lesotho-flag-colors-codes/' },
  keywords: ["lesotho flag colors","lesotho flag color codes","lesotho flag hex","lesotho flag rgb","flag colors","flag color codes"],
  openGraph: {
    title: "Lesotho Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Lesotho flag colors and color codes: #ffffff, #00259b, #20944b, #000000, #8fc9a5. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
    url: `${SITE_URL}/lesotho-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Lesotho Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Lesotho flag colors and color codes: #ffffff, #00259b, #20944b, #000000, #8fc9a5. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('lesotho')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/lesotho-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Lesotho Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "Lesotho flag colors and color codes: #ffffff, #00259b, #20944b, #000000, #8fc9a5. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Lesotho`,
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
        { '@type': 'ListItem', position: 3, name: "Lesotho Flag Colors & Codes", item: pageUrl },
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
