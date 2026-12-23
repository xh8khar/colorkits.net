import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HEX to RGB565 Converter - Free Online Color Tool',
  description: 'Convert HEX colors to 16-bit RGB565 values for embedded displays and microcontrollers. Free HEX to RGB565 converter with live preview and manual color picker.',
  alternates: { canonical: '/hex-to-rgb565/' },
  keywords: ['hex to rgb565', 'hex to rgb565 converter', 'rgb565 converter', '16 bit color', 'embedded display color'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hex-to-rgb565/',
    title: 'HEX to RGB565 Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX colors to 16-bit RGB565 values for embedded screens.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HEX to RGB565 Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX colors to 16-bit RGB565 values for embedded screens.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
