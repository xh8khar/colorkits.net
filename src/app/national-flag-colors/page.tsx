import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'National Flag Colors — Pick Colors from National Flags',
  description: 'Browse national flag colors for countries around the world. Pick colors directly from flag images, copy HEX, RGB and HSL values, and discover flag palettes.',
  alternates: { canonical: '/national-flag-colors/' },
  keywords: ['flag colors', 'country flag colors', 'national flag colors', 'flag color codes', 'flag color reference'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/national-flag-colors/',
    title: 'National Flag Colors - Free Online Color Tool | ColorKits',
    description: 'Browse country flag colors for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'National Flag Colors - Free Online Color Tool | ColorKits',
    description: 'Browse country flag colors for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
