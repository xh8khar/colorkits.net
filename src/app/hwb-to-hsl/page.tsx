import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HWB to HSL Converter - Free Online Color Tool',
  description: 'Convert HWB colors to HSL for familiar hue, saturation and lightness editing. Free HWB to HSL converter with live preview and manual color picker.',
  alternates: { canonical: '/hwb-to-hsl/' },
  keywords: ['hwb to hsl', 'hwb to hsl converter', 'convert hwb to hsl', 'hwb hsl', 'hsl converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hwb-to-hsl/',
    title: 'HWB to HSL Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HWB colors to HSL values instantly in your browser.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HWB to HSL Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HWB colors to HSL values instantly in your browser.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
