import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HWB to RGB Converter - Free Online Color Tool',
  description: 'Convert HWB (Hue, Whiteness, Blackness) color values to RGB format instantly. Free online HWB to RGB converter for modern CSS color format support.',
  alternates: { canonical: '/hwb-to-rgb/' },
  keywords: ['hwb to rgb', 'hwb to rgb converter', 'hwb to rgb color', 'hwb color to rgb', 'hwb converter'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hwb-to-rgb/',
    title: 'HWB to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HWB (Hue, Whiteness, Blackness) color values to RGB format instantly.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HWB to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HWB (Hue, Whiteness, Blackness) color values to RGB format instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
