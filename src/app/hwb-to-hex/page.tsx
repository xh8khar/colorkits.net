import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HWB to HEX Converter - Free Online Color Tool',
  description: 'Convert HWB (Hue, Whiteness, Blackness) color values to HEX codes instantly. Free online HWB to HEX converter supporting CSS Color Module Level 4 format.',
  alternates: { canonical: '/hwb-to-hex/' },
  keywords: ['hwb to hex', 'hwb to hex converter', 'hwb to hex code', 'hwb color to hex', 'hwb converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hwb-to-hex/',
    title: 'HWB to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HWB (Hue, Whiteness, Blackness) color values to HEX codes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HWB to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HWB (Hue, Whiteness, Blackness) color values to HEX codes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
