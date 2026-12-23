import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Alpha Color Picker - Free Online Color Tool',
  description: 'Pick colors with alpha channel and transparency controls. Free online alpha color picker for designers and developers working with RGBA, HSLA, and opacity values.',
  alternates: { canonical: '/alpha-color-picker/' },
  keywords: ['alpha color picker', 'alpha color picker tool', 'alpha color picker online', 'alpha color picker color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/alpha-color-picker/',
    title: 'Alpha Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick colors with alpha channel and transparency controls.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Alpha Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick colors with alpha channel and transparency controls.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
