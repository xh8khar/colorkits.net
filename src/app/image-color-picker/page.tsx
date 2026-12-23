import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Image Color Picker - Free Online Color Tool',
  description: 'Pick colors from uploaded images with precision. Free online image color picker for designers and developers. Extract color values from photos, illustrations, and graphics.',
  alternates: { canonical: '/image-color-picker/' },
  keywords: ['image color picker', 'image color picker tool', 'image color picker online', 'image color picker color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/image-color-picker/',
    title: 'Image Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick colors from uploaded images with precision.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Image Color Picker - Free Online Color Tool | ColorKits',
    description: 'Pick colors from uploaded images with precision.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
