import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'HSV to RGB Converter - Free Online Color Tool',
  description: 'Convert HSV (Hue, Saturation, Value) color values to RGB format instantly. Free online HSV to RGB converter for designers and developers working with color models.',
  alternates: { canonical: '/hsv-to-rgb/' },
  keywords: ['hsv to rgb', 'hsv to rgb converter', 'hsv to rgb color', 'hsv color to rgb', 'hsv converter'],
  openGraph: {
    url: 'https://www.colorkits.net/hsv-to-rgb/',
    title: 'HSV to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSV (Hue, Saturation, Value) color values to RGB format instantly.',
  },
  twitter: {
    title: 'HSV to RGB Converter - Free Online Color Tool | ColorKits',
    description: 'Convert HSV (Hue, Saturation, Value) color values to RGB format instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
