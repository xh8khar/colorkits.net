import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Country Flag Colors — Pick Exact Colors from 200+ Flags',
  description: 'Flags from more than 200 countries and territories, with their colors ready to sample. Click a flag to pick any pixel, copy HEX, RGB, HSL or CMYK, and open a country page for the full set of codes.',
  alternates: { canonical: '/country-flag-colors/' },
  keywords: ['flag colors', 'country flag colors', 'national flag colors', 'flag color codes', 'flag color reference'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/country-flag-colors/',
    title: 'Country Flag Colors — Pick Exact Colors from 200+ Flags | ColorKits',
    description: 'Click a flag, sample any pixel, and copy the exact HEX, RGB, HSL or CMYK values.',	
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Country Flag Colors — Pick Exact Colors from 200+ Flags | ColorKits',
    description: 'Click a flag, sample any pixel, and copy the exact HEX, RGB, HSL or CMYK values.',	
  },
}

export default function Page() {
  return <ToolPageClient />
}
