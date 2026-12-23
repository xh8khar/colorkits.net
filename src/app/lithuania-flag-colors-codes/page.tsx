import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('lithuania')!

export const metadata: Metadata = {
  title: "Lithuania Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "Lithuania flag colors and color codes: #fee000, #e6050c, #03720b, #000000, #af1f0c. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  alternates: { canonical: '/lithuania-flag-colors-codes/' },
  keywords: ["lithuania flag colors","lithuania flag color codes","lithuania flag hex","lithuania flag rgb","flag colors","flag color codes"],
  openGraph: {
    title: "Lithuania Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Lithuania flag colors and color codes: #fee000, #e6050c, #03720b, #000000, #af1f0c. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
    url: `${SITE_URL}/lithuania-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Lithuania Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Lithuania flag colors and color codes: #fee000, #e6050c, #03720b, #000000, #af1f0c. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('lithuania')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/lithuania-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Lithuania Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "Lithuania flag colors and color codes: #fee000, #e6050c, #03720b, #000000, #af1f0c. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Lithuania`,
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
        { '@type': 'ListItem', position: 3, name: "Lithuania Flag Colors & Codes", item: pageUrl },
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
