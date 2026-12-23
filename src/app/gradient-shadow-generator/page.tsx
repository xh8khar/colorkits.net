import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Gradient Shadow Generator - Free Online Color Tool',
  description: 'Generate and explore gradient shadow generator for your design projects. Free online tool for designers and developers. Create beautiful color combinations with real-time preview.',
  alternates: { canonical: '/gradient-shadow-generator/' },
  keywords: ['gradient shadow generator', 'gradient shadow generator tool', 'gradient shadow generator online', 'gradient shadow generator color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/gradient-shadow-generator/',
    title: 'Gradient Shadow Generator - Free Online Color Tool | ColorKits',
    description: 'Generate and explore gradient shadow generator for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Gradient Shadow Generator - Free Online Color Tool | ColorKits',
    description: 'Generate and explore gradient shadow generator for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
