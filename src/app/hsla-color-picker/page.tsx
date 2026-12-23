import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HSLA Color Picker - Free Online Color Tool',
  description: 'Pick HSLA colors with alpha channel support. Free online HSLA color picker for web developers and designers. Select colors with transparency and get hsla() values instantly.',
  alternates: { canonical: '/hsla-color-picker/' },
  keywords: ['hsla color picker', 'hsla color picker tool', 'hsla color picker online', 'hsla color picker color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hsla-color-picker/',
    title: 'HSLA Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick HSLA colors with alpha channel support.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HSLA Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick HSLA colors with alpha channel support.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
