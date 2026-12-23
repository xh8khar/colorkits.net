import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'CMYK to RGB Converter - Free Online Color Tool',
  description: 'Convert CMYK color values to RGB format for digital displays. Free online CMYK to RGB converter for print designers converting artwork for web and screen use.',
  alternates: { canonical: '/cmyk-to-rgb/' },
  keywords: ['cmyk to rgb', 'cmyk to rgb converter', 'cmyk to rgb color', 'cmyk for web', 'cmyk converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/cmyk-to-rgb/',
    title: 'CMYK to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert CMYK color values to RGB format for digital displays.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'CMYK to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert CMYK color values to RGB format for digital displays.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
