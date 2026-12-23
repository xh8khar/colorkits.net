import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('eritrea')!

export const metadata: Metadata = {
  title: "Eritrea Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "Eritrea flag colors and color codes: #ff0000, #00af4e, #1bbff2, #000000, #ffd229. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  alternates: { canonical: '/eritrea-flag-colors-codes/' },
  keywords: ["eritrea flag colors","eritrea flag color codes","eritrea flag hex","eritrea flag rgb","flag colors","flag color codes"],
  openGraph: {
    title: "Eritrea Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Eritrea flag colors and color codes: #ff0000, #00af4e, #1bbff2, #000000, #ffd229. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
    url: `${SITE_URL}/eritrea-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Eritrea Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Eritrea flag colors and color codes: #ff0000, #00af4e, #1bbff2, #000000, #ffd229. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('eritrea')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/eritrea-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Eritrea Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "Eritrea flag colors and color codes: #ff0000, #00af4e, #1bbff2, #000000, #ffd229. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Eritrea`,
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
        { '@type': 'ListItem', position: 3, name: "Eritrea Flag Colors & Codes", item: pageUrl },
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
