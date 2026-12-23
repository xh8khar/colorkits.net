import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Background Color Detector - Free Online Color Tool',
  description: 'Detect and identify background colors from images and designs. Free online background color detector for analyzing color schemes and extracting dominant background hues.',
  alternates: { canonical: '/background-color-detector/' },
  keywords: ['background color detector', 'background color detector tool', 'background color detector online', 'background color detector color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/background-color-detector/',
    title: 'Background Color Detector - Free Online Color Tool | ColorKits',
    description: 'Detect and identify background colors from images and designs.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Background Color Detector - Free Online Color Tool | ColorKits',
    description: 'Detect and identify background colors from images and designs.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
