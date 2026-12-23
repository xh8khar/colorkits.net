import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('costa_rica')!

export const metadata: Metadata = {
  title: "Costa Rica Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "Costa Rica flag colors and color codes: #ffffff, #002b7f, #ce1126, #2b2c2d, #9eaece. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  alternates: { canonical: '/costa-rica-flag-colors-codes/' },
  keywords: ["costa rica flag colors","costa rica flag color codes","costa rica flag hex","costa rica flag rgb","flag colors","flag color codes"],
  openGraph: {
    title: "Costa Rica Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Costa Rica flag colors and color codes: #ffffff, #002b7f, #ce1126, #2b2c2d, #9eaece. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
    url: `${SITE_URL}/costa-rica-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Costa Rica Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Costa Rica flag colors and color codes: #ffffff, #002b7f, #ce1126, #2b2c2d, #9eaece. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('costa_rica')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/costa-rica-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Costa Rica Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "Costa Rica flag colors and color codes: #ffffff, #002b7f, #ce1126, #2b2c2d, #9eaece. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Costa Rica`,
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
        { '@type': 'ListItem', position: 3, name: "Costa Rica Flag Colors & Codes", item: pageUrl },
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
