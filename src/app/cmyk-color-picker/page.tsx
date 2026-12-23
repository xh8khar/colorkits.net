import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'CMYK Color Picker - Free Online Color Tool',
  description: 'Pick CMYK colors for print design with an interactive picker. Free online CMYK color picker for graphic designers preparing artwork for print production.',
  alternates: { canonical: '/cmyk-color-picker/' },
  keywords: ['cmyk color picker', 'cmyk color picker tool', 'cmyk color picker online', 'cmyk color picker color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/cmyk-color-picker/',
    title: 'CMYK Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick CMYK colors for print design with an interactive picker.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'CMYK Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick CMYK colors for print design with an interactive picker.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
