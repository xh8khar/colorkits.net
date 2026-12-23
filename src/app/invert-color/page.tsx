import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Invert Color - Free Online Color Tool',
  description: 'Invert any color to its opposite on the color wheel. Free online color inverter for designers and developers. Get accurate complementary and inverted colors with real-time preview.',
  alternates: { canonical: '/invert-color/' },
  keywords: ['invert color', 'color inverter', 'inverse color', 'complementary color', 'color invert tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/invert-color/',
    title: 'Invert Color - Free Online Color Tool | ColorKits',
    description: 'Invert any color to its opposite on the color wheel.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Invert Color - Free Online Color Tool | ColorKits',
    description: 'Invert any color to its opposite on the color wheel.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
