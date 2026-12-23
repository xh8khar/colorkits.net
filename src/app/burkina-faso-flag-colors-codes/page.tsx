import type { Metadata } from 'next'
import CountryFlagPage from '@/components/tools/CountryFlagPage'
import { getFlagCountry, getRelatedFlags } from '@/lib/flagSlugs'
import { buildFlagColorCodes, buildFlagFaq } from '@/lib/flagColors'
import { SITE_URL } from '@/lib/site'

const country = getFlagCountry('burkina_faso')!

export const metadata: Metadata = {
  title: "Burkina Faso Flag Colors & Codes — HEX, RGB, HSL, CMYK",
  description: "The Burkina Faso flag in exact numbers: #006600, #dc0302, #000000, #fbfa00, #7d2f03. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  alternates: { canonical: '/burkina-faso-flag-colors-codes/' },
  keywords: ["burkina faso flag colors","burkina faso flag color codes","burkina faso flag hex","burkina faso flag rgb","flag colors","flag color codes"],
  openGraph: {
    images: [{ url: 'https://img.singhs.com.np/country/burkina_faso.png', width: 1200, height: 630, alt: 'Flag of Burkina Faso' }],
    siteName: 'ColorKits',
    locale: 'en_US',
    title: "Burkina Faso Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Burkina Faso flag in exact numbers: #006600, #dc0302, #000000, #fbfa00, #7d2f03. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
    url: `${SITE_URL}/burkina-faso-flag-colors-codes/`,
    type: 'article',
  },
  twitter: {
    images: ['https://img.singhs.com.np/country/burkina_faso.png'],
    card: 'summary_large_image',
    title: "Burkina Faso Flag Colors & Codes — HEX, RGB, HSL | ColorKits",
    description: "The Burkina Faso flag in exact numbers: #006600, #dc0302, #000000, #fbfa00, #7d2f03. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
  },
}

export default function Page() {
  const related = getRelatedFlags('burkina_faso')
  const codes = buildFlagColorCodes(country)
  const faq = buildFlagFaq(country, codes)
  const pageUrl = `${SITE_URL}/burkina-faso-flag-colors-codes/`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: "Burkina Faso Flag Colors & Codes — HEX, RGB, HSL, CMYK",
      description: "The Burkina Faso flag in exact numbers: #006600, #dc0302, #000000, #fbfa00, #7d2f03. Sample any pixel from the flag image, copy HEX, RGB, HSL, HSV or CMYK, and grab ready-to-use CSS variables.",
      url: pageUrl,
      about: {
        '@type': 'Thing',
        name: `Flag of Burkina Faso`,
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
        { '@type': 'ListItem', position: 3, name: "Burkina Faso Flag Colors & Codes", item: pageUrl },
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
