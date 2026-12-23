import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'LAB Color Picker - Free Online Color Tool',
  description: 'Pick LAB color space values with an interactive picker. Free online CIELAB color picker for designers working with device-independent color representation.',
  alternates: { canonical: '/lab-color-picker/' },
  keywords: ['lab color picker', 'lab color picker tool', 'lab color picker online', 'lab color picker color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/lab-color-picker/',
    title: 'LAB Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick LAB color space values with an interactive picker.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'LAB Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick LAB color space values with an interactive picker.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
