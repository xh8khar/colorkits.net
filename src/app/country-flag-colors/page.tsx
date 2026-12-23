import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Country Flag Colors — Pick Colors from Flag Images',
  description: 'Explore official colors from flags of 200+ countries and territories. Click any flag image to pick exact pixel colors, copy HEX, RGB and HSL values, and browse flag palettes.',
  alternates: { canonical: '/country-flag-colors/' },
  keywords: ['flag colors', 'country flag colors', 'national flag colors', 'flag color codes', 'flag color reference'],
  openGraph: {
    url: 'https://www.colorkits.net/country-flag-colors/',
    title: 'Country Flag Colors - Free Online Color Tool | ColorKits',
    description: 'Browse country flag colors for your design projects.',
  },
  twitter: {
    title: 'Country Flag Colors - Free Online Color Tool | ColorKits',
    description: 'Browse country flag colors for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
