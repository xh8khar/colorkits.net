import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Multi-Stop Gradient Generator - Free Online Color Tool',
  description: 'Generate and explore multi stop gradient for your design projects. Free online tool for designers and developers. Create beautiful color combinations with real-time preview.',
  alternates: { canonical: '/multi-stop-gradient/' },
  keywords: ['multi stop gradient', 'multi stop gradient tool', 'multi stop gradient online', 'multi stop gradient color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/multi-stop-gradient/',
    title: 'Multi-Stop Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Generate and explore multi stop gradient for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Multi-Stop Gradient Generator - Free Online Color Tool | ColorKits',
    description: 'Generate and explore multi stop gradient for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
