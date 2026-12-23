import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Gradient Mixer - Free Online Color Tool',
  description: 'Create beautiful gradient mixer with customizable options. Free online gradient mixer generator for web developers and designers. Generate with real-time preview and CSS code export.',
  alternates: { canonical: '/gradient-mixer/' },
  keywords: ['gradient mixer', 'gradient blender', 'mix gradients', 'gradient combiner', 'gradient tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/gradient-mixer/',
    title: 'Gradient Mixer - Free Online Color Tool | ColorKits',
    description: 'Create beautiful gradient mixer with customizable options.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Gradient Mixer - Free Online Color Tool | ColorKits',
    description: 'Create beautiful gradient mixer with customizable options.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
