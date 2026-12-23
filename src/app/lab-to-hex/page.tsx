import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'LAB to HEX Converter - Free Online Color Tool',
  description: 'Convert CIELAB (L*a*b*) color space values to HEX codes instantly. Free online LAB to HEX converter for accurate, device-independent color representation in web projects.',
  alternates: { canonical: '/lab-to-hex/' },
  keywords: ['lab to hex', 'lab to hex converter', 'lab color to hex', 'cielab to hex', 'lab converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/lab-to-hex/',
    title: 'LAB to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert CIELAB (L*a*b*) color space values to HEX codes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'LAB to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert CIELAB (L*a*b*) color space values to HEX codes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
