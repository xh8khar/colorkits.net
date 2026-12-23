import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Pastel Color Library - Free Online Color Tool',
  description: 'Browse and explore pastel color library for your design projects. Free online color reference tool for designers and developers. Find the perfect colors with search, filter, and copy-ready color values.',
  alternates: { canonical: '/pastel-library/' },
  keywords: ['pastel library', 'pastel library tool', 'pastel library online', 'pastel library color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/pastel-library/',
    title: 'Pastel Color Library - Free Online Color Tool | ColorKits',
    description: 'Browse and explore pastel color library for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Pastel Color Library - Free Online Color Tool | ColorKits',
    description: 'Browse and explore pastel color library for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
