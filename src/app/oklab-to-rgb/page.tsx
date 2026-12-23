import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'OKLab to RGB Converter - Free Online Color Tool',
  description: 'Convert OKLab color space values to RGB format instantly. Free online OKLab to RGB converter for accurate color transformations using perceptually uniform color space.',
  alternates: { canonical: '/oklab-to-rgb/' },
  keywords: ['oklab to rgb', 'oklab to rgb converter', 'oklab color to rgb', 'oklab to rgb value', 'oklab converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/oklab-to-rgb/',
    title: 'OKLab to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert OKLab color space values to RGB format instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'OKLab to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert OKLab color space values to RGB format instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
