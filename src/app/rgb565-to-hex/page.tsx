import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'RGB565 to HEX Converter - Free Online Color Tool',
  description: 'Convert 16-bit RGB565 values back to HEX colors for web and UI use. Free RGB565 to HEX converter with live preview and manual color picker.',
  alternates: { canonical: '/rgb565-to-hex/' },
  keywords: ['rgb565 to hex', 'rgb565 to hex converter', 'convert rgb565 to hex', '16 bit color', 'embedded display'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/rgb565-to-hex/',
    title: 'RGB565 to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert 16-bit RGB565 values back to HEX colors instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'RGB565 to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert 16-bit RGB565 values back to HEX colors instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
