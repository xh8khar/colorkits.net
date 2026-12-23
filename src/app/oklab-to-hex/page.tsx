import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'OKLab to HEX Converter - Free Online Color Tool',
  description: 'Convert OKLab color space values to HEX codes instantly. Free online OKLab to HEX converter for perceptually uniform color representation in modern web applications.',
  alternates: { canonical: '/oklab-to-hex/' },
  keywords: ['oklab to hex', 'oklab to hex converter', 'oklab color to hex', 'oklab to hex code', 'oklab converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/oklab-to-hex/',
    title: 'OKLab to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert OKLab color space values to HEX codes instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'OKLab to HEX Converter - Free Online Color Tool | ColorKits',
    description: 'Convert OKLab color space values to HEX codes instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
