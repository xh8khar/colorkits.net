import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'RGB to HWB Converter - Free Online Color Tool',
  description: 'Convert RGB color values to HWB (Hue, Whiteness, Blackness) format instantly. Free online RGB to HWB converter for CSS Color Module Level 4 format support.',
  alternates: { canonical: '/rgb-to-hwb/' },
  keywords: ['rgb to hwb', 'rgb to hwb converter', 'rgb color to hwb', 'rgb to hwb calculator', 'hwb converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/rgb-to-hwb/',
    title: 'RGB to HWB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGB color values to HWB (Hue, Whiteness, Blackness) format instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'RGB to HWB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGB color values to HWB (Hue, Whiteness, Blackness) format instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
