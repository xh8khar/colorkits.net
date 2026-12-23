import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HEX to HWB Converter - Free Online Color Tool',
  description: 'Convert HEX color codes to HWB (Hue, Whiteness, Blackness) values instantly. Free online HEX to HWB converter for CSS Color Module Level 4 color format support.',
  alternates: { canonical: '/hex-to-hwb/' },
  keywords: ['hex to hwb', 'hex to hwb converter', 'hwb converter', 'hex to hwb color', 'hwb color converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hex-to-hwb/',
    title: 'HEX to HWB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX color codes to HWB (Hue, Whiteness, Blackness) values instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HEX to HWB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX color codes to HWB (Hue, Whiteness, Blackness) values instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
