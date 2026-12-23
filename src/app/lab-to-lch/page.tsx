import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'LAB to LCH Converter - Free Online Color Tool',
  description: 'Convert CIELAB colors to LCH polar values for perceptual color work. Free LAB to LCH converter with live preview and instant copy.',
  alternates: { canonical: '/lab-to-lch/' },
  keywords: ['lab to lch', 'lab to lch converter', 'convert lab to lch', 'cielab lch', 'perceptual color'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/lab-to-lch/',
    title: 'LAB to LCH Converter - Free Online Color Tool | ColorKits',
    description: 'Convert CIELAB colors to LCH polar values in your browser.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'LAB to LCH Converter - Free Online Color Tool | ColorKits',
    description: 'Convert CIELAB colors to LCH polar values in your browser.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
