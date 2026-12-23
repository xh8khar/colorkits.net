import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'RGB to LAB Converter - Free Online Color Tool',
  description: 'Convert RGB color values to CIELAB (L*a*b*) color space instantly. Free online RGB to LAB converter for accurate, device-independent color representation and analysis.',
  alternates: { canonical: '/rgb-to-lab/' },
  keywords: ['rgb to lab', 'rgb to lab converter', 'rgb color to lab', 'rgb to cielab', 'lab converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/rgb-to-lab/',
    title: 'RGB to LAB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGB color values to CIELAB (L*a*b*) color space instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'RGB to LAB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGB color values to CIELAB (L*a*b*) color space instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
