import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('austria')!

export const metadata: Metadata = {
  title: "Austria Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "Austria flag colors and color codes: #d72b2c, #ffffff, #2b2c2d, #8b2c2d, #f4c7c7. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  alternates: { canonical: '/austria-flag-colors-codes/' },
  keywords: ["austria flag colors","austria flag color codes","austria flag hex","austria flag rgb","flag colors","flag color codes"],
  openGraph: {
    title: "Austria Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Austria flag colors and color codes: #d72b2c, #ffffff, #2b2c2d, #8b2c2d, #f4c7c7. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
    url: `${SITE_URL}/austria-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Austria Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Austria flag colors and color codes: #d72b2c, #ffffff, #2b2c2d, #8b2c2d, #f4c7c7. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('austria')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/austria-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Austria Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "Austria flag colors and color codes: #d72b2c, #ffffff, #2b2c2d, #8b2c2d, #f4c7c7. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Austria`,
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
        { '@type': 'ListItem', position: 3, name: "Austria Flag Colors & Codes", item: pageUrl },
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
