import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HEX to OKLab Converter - Free Online Color Tool',
  description: 'Convert HEX color codes to OKLab color space values instantly. Free online HEX to OKLab converter for perceptually uniform color representation in modern web development.',
  alternates: { canonical: '/hex-to-oklab/' },
  keywords: ['hex to oklab', 'hex to oklab converter', 'oklab converter', 'hex to oklab color', 'oklab color space'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hex-to-oklab/',
    title: 'HEX to OKLab Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX color codes to OKLab color space values instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HEX to OKLab Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HEX color codes to OKLab color space values instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
