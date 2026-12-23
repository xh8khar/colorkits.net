import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HWB Color Picker - Free Online Color Tool',
  description: 'Pick HWB colors with an interactive color picker. Free online HWB color picker supporting CSS Color Module Level 4 format. Select colors with whiteness and blackness controls.',
  alternates: { canonical: '/hwb-color-picker/' },
  keywords: ['hwb color picker', 'hwb color picker tool', 'hwb color picker online', 'hwb color picker color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/hwb-color-picker/',
    title: 'HWB Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick HWB colors with an interactive color picker.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'HWB Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick HWB colors with an interactive color picker.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
