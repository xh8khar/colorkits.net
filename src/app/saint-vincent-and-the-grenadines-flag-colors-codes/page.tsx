import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('saint_vincent_and_the_grenadines')!

export const metadata: Metadata = {
  title: "Saint Vincent and the Grenadines Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "Saint Vincent and the Grenadines flag colors and color codes: #fcd116, #009e60, #0072c6. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  alternates: { canonical: '/saint-vincent-and-the-grenadines-flag-colors-codes/' },
  keywords: ["saint vincent and the grenadines flag colors","saint vincent and the grenadines flag color codes","saint vincent and the grenadines flag hex","saint vincent and the grenadines flag rgb","flag colors","flag color codes"],
  openGraph: {
    title: "Saint Vincent and the Grenadines Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Saint Vincent and the Grenadines flag colors and color codes: #fcd116, #009e60, #0072c6. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
    url: `${SITE_URL}/saint-vincent-and-the-grenadines-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Saint Vincent and the Grenadines Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "Saint Vincent and the Grenadines flag colors and color codes: #fcd116, #009e60, #0072c6. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('saint_vincent_and_the_grenadines')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/saint-vincent-and-the-grenadines-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Saint Vincent and the Grenadines Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "Saint Vincent and the Grenadines flag colors and color codes: #fcd116, #009e60, #0072c6. HEX, RGB, HSL, CMYK and HSV values, flag image color picker, and CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Saint Vincent and the Grenadines`,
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
        { '@type': 'ListItem', position: 3, name: "Saint Vincent and the Grenadines Flag Colors & Codes", item: pageUrl },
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
