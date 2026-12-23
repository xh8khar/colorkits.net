import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('sao_tome_and_principe')!

export const metadata: Metadata = {
  title: "Sao Tome and Principe Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "Sao Tome and Principe flag colors and color codes: #12ad2b, #ffce00, #d21034, #000000. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  alternates: { canonical: '/sao-tome-and-principe-flag-colors-codes/' },
  keywords: ["sao tome and principe flag colors","sao tome and principe flag color codes","sao tome and principe flag hex","sao tome and principe flag rgb","flag colors","flag color codes"],
  openGraph: {
    title: "Sao Tome and Principe Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Sao Tome and Principe flag colors and color codes: #12ad2b, #ffce00, #d21034, #000000. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
    url: `${SITE_URL}/sao-tome-and-principe-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Sao Tome and Principe Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Sao Tome and Principe flag colors and color codes: #12ad2b, #ffce00, #d21034, #000000. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('sao_tome_and_principe')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/sao-tome-and-principe-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Sao Tome and Principe Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "Sao Tome and Principe flag colors and color codes: #12ad2b, #ffce00, #d21034, #000000. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Sao Tome and Principe`,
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
        { '@type': 'ListItem', position: 3, name: "Sao Tome and Principe Flag Colors & Codes", item: pageUrl },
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
