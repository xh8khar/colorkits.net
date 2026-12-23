import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'OKLab to OKLCH Converter - Free Online Color Tool',
  description: 'Convert OKLab colors to cylindrical OKLCH values for modern CSS palettes. Free OKLab to OKLCH converter with live preview and manual picker.',
  alternates: { canonical: '/oklab-to-oklch/' },
  keywords: ['oklab to oklch', 'oklab to oklch converter', 'convert oklab to oklch', 'oklch color', 'modern css color'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/oklab-to-oklch/',
    title: 'OKLab to OKLCH Converter - Free Online Color Tool | ColorKits',
    description: 'Convert OKLab colors to OKLCH lightness, chroma and hue values.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'OKLab to OKLCH Converter - Free Online Color Tool | ColorKits',
    description: 'Convert OKLab colors to OKLCH lightness, chroma and hue values.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
