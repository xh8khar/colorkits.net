import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HEX to RGB Converter - Free Online Color Tool',
  description: 'Convert HEX color codes to RGB values instantly. Free online HEX to RGB converter for web developers and designers. Supports #RRGGBB, #RGB, and 8-digit HEX formats with real-time preview.',
  alternates: { canonical: '/hex-to-rgb/' },
  keywords: ['hex to rgb', 'hex to rgb converter', 'hex color converter', 'hex code to rgb', 'hex to rgb calculator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hex-to-rgb/',
    title: 'HEX to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX color codes to RGB values instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HEX to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX color codes to RGB values instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
