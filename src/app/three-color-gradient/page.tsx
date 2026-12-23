import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Three Color Gradient Generator - Free Online Color Tool',
  description: 'Generate and explore three color gradient for your design projects. Free online tool for designers and developers. Create beautiful color combinations with real-time preview.',
  alternates: { canonical: '/three-color-gradient/' },
  keywords: ['three color gradient', 'three color gradient tool', 'three color gradient online', 'three color gradient color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/three-color-gradient/',
    title: 'Three Color Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Generate and explore three color gradient for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Three Color Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Generate and explore three color gradient for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
