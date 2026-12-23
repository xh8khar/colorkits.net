import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Universal Color Converter - Free Online Color Tool',
  description: 'Convert colors between HEX, RGB, HSL, HSV, CMYK, LAB, LCH, OKLab, OKLCH, and HWB formats. Free online universal color converter with real-time preview and batch conversion support.',
  alternates: { canonical: '/universal-color-converter/' },
  keywords: ['universal color converter', 'universal color converter tool', 'universal color converter online', 'universal color converter color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/universal-color-converter/',
    title: 'Universal Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert colors between HEX, RGB, HSL, HSV, CMYK, LAB, LCH, OKLab, OKLCH, and HWB formats.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Universal Color Converter - Free Online Color Tool | ColorKits',
    description: 'Convert colors between HEX, RGB, HSL, HSV, CMYK, LAB, LCH, OKLab, OKLCH, and HWB formats.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
