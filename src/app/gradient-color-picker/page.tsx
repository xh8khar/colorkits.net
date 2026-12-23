import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Gradient Color Picker - Free Online Color Tool',
  description: 'Pick and create gradient colors with an interactive picker. Free online gradient color picker for designing smooth color transitions and multi-stop gradients.',
  alternates: { canonical: '/gradient-color-picker/' },
  keywords: ['gradient color picker', 'gradient color picker tool', 'gradient color picker online', 'gradient color picker color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/gradient-color-picker/',
    title: 'Gradient Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick and create gradient colors with an interactive picker.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Gradient Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick and create gradient colors with an interactive picker.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
