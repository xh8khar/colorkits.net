import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'LAB to RGB Converter - Free Online Color Tool',
  description: 'Convert CIELAB (L*a*b*) color space values to RGB format instantly. Free online LAB to RGB converter for accurate color space transformation in design workflows.',
  alternates: { canonical: '/lab-to-rgb/' },
  keywords: ['lab to rgb', 'lab to rgb converter', 'lab color to rgb', 'cielab to rgb', 'lab converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/lab-to-rgb/',
    title: 'LAB to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert CIELAB (L*a*b*) color space values to RGB format instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'LAB to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert CIELAB (L*a*b*) color space values to RGB format instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
