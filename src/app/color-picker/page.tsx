import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Color Picker - Free Online Color Tool',
  description: 'Pick and identify colors from anywhere with a precision color picker. Free online color picker for web developers and designers. Select colors visually and get instant values in multiple formats.',
  alternates: { canonical: '/color-picker/' },
  keywords: ['color picker', 'color picker tool', 'color picker online', 'color picker color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/color-picker/',
    title: 'Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick and identify colors from anywhere with a precision color picker.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick and identify colors from anywhere with a precision color picker.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
