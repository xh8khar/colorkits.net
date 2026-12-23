import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Multi Color Picker - Free Online Color Tool',
  description: 'Pick multiple colors simultaneously with an advanced color picker. Free online multi-color picker for building color palettes and comparing color values side by side.',
  alternates: { canonical: '/multi-color-picker/' },
  keywords: ['multi color picker', 'multi color picker tool', 'multi color picker online', 'multi color picker color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/multi-color-picker/',
    title: 'Multi Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick multiple colors simultaneously with an advanced color picker.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Multi Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick multiple colors simultaneously with an advanced color picker.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
