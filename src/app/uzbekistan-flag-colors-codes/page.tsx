import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('uzbekistan')!

export const metadata: Metadata = {
  title: "Uzbekistan Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "Uzbekistan flag colors and color codes: #ffffff, #4a9400, #087bce, #000000, #de2918. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  alternates: { canonical: '/uzbekistan-flag-colors-codes/' },
  keywords: ["uzbekistan flag colors","uzbekistan flag color codes","uzbekistan flag hex","uzbekistan flag rgb","flag colors","flag color codes"],
  openGraph: {
    title: "Uzbekistan Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Uzbekistan flag colors and color codes: #ffffff, #4a9400, #087bce, #000000, #de2918. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
    url: `${SITE_URL}/uzbekistan-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Uzbekistan Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Uzbekistan flag colors and color codes: #ffffff, #4a9400, #087bce, #000000, #de2918. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('uzbekistan')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/uzbekistan-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Uzbekistan Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "Uzbekistan flag colors and color codes: #ffffff, #4a9400, #087bce, #000000, #de2918. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Uzbekistan`,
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
        { '@type': 'ListItem', position: 3, name: "Uzbekistan Flag Colors & Codes", item: pageUrl },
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
