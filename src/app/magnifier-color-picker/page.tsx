import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Magnifier Color Picker - Free Online Color Tool',
  description: 'Magnify and pick colors from images with precision zoom controls. Free online magnifier color picker for detailed color selection and analysis.',
  alternates: { canonical: '/magnifier-color-picker/' },
  keywords: ['magnifier color picker', 'magnifier color picker tool', 'magnifier color picker online', 'magnifier color picker color tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/magnifier-color-picker/',
    title: 'Magnifier Color Picker - Free Online Color Tool | ColorKits',
    description: 'Magnify and pick colors from images with precision zoom controls.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Magnifier Color Picker - Free Online Color Tool | ColorKits',
    description: 'Magnify and pick colors from images with precision zoom controls.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
