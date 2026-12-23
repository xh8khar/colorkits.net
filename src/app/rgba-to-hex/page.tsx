import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'RGBA to HEX Converter - Free Online Color Tool',
  description: 'Convert RGBA color values with alpha channel to HEX codes instantly. Free online RGBA to HEX converter for web developers and designers preserving transparency in conversion.',
  alternates: { canonical: '/rgba-to-hex/' },
  keywords: ['rgba to hex', 'rgba to hex converter', 'rgba with alpha to hex', 'rgba to hex code', 'rgba converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/rgba-to-hex/',
    title: 'RGBA to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGBA color values with alpha channel to HEX codes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'RGBA to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGBA color values with alpha channel to HEX codes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
