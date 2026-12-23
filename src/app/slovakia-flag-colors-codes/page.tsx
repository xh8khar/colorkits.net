import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('slovakia')!

export const metadata: Metadata = {
  title: "Slovakia Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "Slovakia flag colors and color codes: #ce1126, #ffffff, #0038a8, #000000, #672567. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  alternates: { canonical: '/slovakia-flag-colors-codes/' },
  keywords: ["slovakia flag colors","slovakia flag color codes","slovakia flag hex","slovakia flag rgb","flag colors","flag color codes"],
  openGraph: {
    title: "Slovakia Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Slovakia flag colors and color codes: #ce1126, #ffffff, #0038a8, #000000, #672567. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
    url: `${SITE_URL}/slovakia-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Slovakia Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Slovakia flag colors and color codes: #ce1126, #ffffff, #0038a8, #000000, #672567. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('slovakia')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/slovakia-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Slovakia Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "Slovakia flag colors and color codes: #ce1126, #ffffff, #0038a8, #000000, #672567. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Slovakia`,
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
        { '@type': 'ListItem', position: 3, name: "Slovakia Flag Colors & Codes", item: pageUrl },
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
