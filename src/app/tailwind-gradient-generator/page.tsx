import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Tailwind Gradient Generator - Free Online Color Tool',
  description: 'Generate tailwind gradient for your design projects. Free online tailwind gradient with customizable options. Create beautiful color combinations and effects with real-time preview and export features.',
  alternates: { canonical: '/tailwind-gradient-generator/' },
  keywords: ['tailwind gradient', 'tailwind gradient generator', 'tailwind gradient tool', 'tailwind gradient online', 'color generator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/tailwind-gradient-generator/',
    title: 'Tailwind Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Generate tailwind gradient for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Tailwind Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Generate tailwind gradient for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
