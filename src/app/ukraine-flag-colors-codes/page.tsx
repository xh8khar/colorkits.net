import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('ukraine')!

export const metadata: Metadata = {
  title: "Ukraine Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "Ukraine flag colors and color codes: #005bbb, #ffd500, #2b2c2d, #13467c, #d2b10a. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  alternates: { canonical: '/ukraine-flag-colors-codes/' },
  keywords: ["ukraine flag colors","ukraine flag color codes","ukraine flag hex","ukraine flag rgb","flag colors","flag color codes"],
  openGraph: {
    title: "Ukraine Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Ukraine flag colors and color codes: #005bbb, #ffd500, #2b2c2d, #13467c, #d2b10a. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
    url: `${SITE_URL}/ukraine-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Ukraine Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Ukraine flag colors and color codes: #005bbb, #ffd500, #2b2c2d, #13467c, #d2b10a. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('ukraine')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/ukraine-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Ukraine Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "Ukraine flag colors and color codes: #005bbb, #ffd500, #2b2c2d, #13467c, #d2b10a. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Ukraine`,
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
        { '@type': 'ListItem', position: 3, name: "Ukraine Flag Colors & Codes", item: pageUrl },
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
