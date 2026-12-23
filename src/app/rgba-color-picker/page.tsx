import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'RGBA Color Picker - Free Online Color Tool',
  description: 'Pick RGBA colors with alpha channel support. Free online RGBA color picker for web developers and designers. Select colors with transparency and get rgba() values.',
  alternates: { canonical: '/rgba-color-picker/' },
  keywords: ['rgba color picker', 'rgba color picker tool', 'rgba color picker online', 'rgba color picker color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/rgba-color-picker/',
    title: 'RGBA Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick RGBA colors with alpha channel support.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'RGBA Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick RGBA colors with alpha channel support.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
