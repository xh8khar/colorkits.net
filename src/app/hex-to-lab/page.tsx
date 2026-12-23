import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HEX to LAB Converter - Free Online Color Tool',
  description: 'Convert HEX color codes to CIELAB (L*a*b*) color space values instantly. Free online HEX to LAB converter for accurate, device-independent color representation.',
  alternates: { canonical: '/hex-to-lab/' },
  keywords: ['hex to lab', 'hex to lab converter', 'lab color converter', 'hex to lab color', 'cielab converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hex-to-lab/',
    title: 'HEX to LAB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX color codes to CIELAB (L*a*b*) color space values instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HEX to LAB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX color codes to CIELAB (L*a*b*) color space values instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
