import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Color Playground - Free Online Color Tool',
  description: 'Experiment and play with colors in an interactive playground. Free online color playground for designers and developers. Mix, blend, and explore colors with real-time visual feedback and multiple tools.',
  alternates: { canonical: '/color-playground/' },
  keywords: ['color playground', 'color playground', 'color playground tool', 'color experiment', 'interactive color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/color-playground/',
    title: 'Color Playground - Free Online Color Tool | ColorKits',
    description: 'Experiment and play with colors in an interactive playground.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Color Playground - Free Online Color Tool | ColorKits',
    description: 'Experiment and play with colors in an interactive playground.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
