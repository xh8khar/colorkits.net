import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'RGBA to HSLA Converter - Free Online Color Tool',
  description: 'Convert RGBA colors to HSLA while keeping the alpha value intact. Free browser-based RGBA to HSLA converter with live preview and copy button.',
  alternates: { canonical: '/rgba-to-hsla/' },
  keywords: ['rgba to hsla', 'rgba to hsla converter', 'convert rgba to hsla', 'hue saturation alpha', 'color converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/rgba-to-hsla/',
    title: 'RGBA to HSLA Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGBA colors to HSLA while keeping alpha transparency.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'RGBA to HSLA Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGBA colors to HSLA while keeping alpha transparency.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
