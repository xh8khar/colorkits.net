import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'UI Screenshot Palette - Free Online Color Tool',
  description: 'Apply ui screenshot palette effects to colors and images. Free online blend mode generator for designers and developers. Experiment with layer blending effects and see real-time results.',
  alternates: { canonical: '/ui-screenshot-palette/' },
  keywords: ['ui screenshot palette', 'ui screenshot palette generator', 'blend mode tool', 'ui screenshot palette effect', 'color blending'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/ui-screenshot-palette/',
    title: 'UI Screenshot Palette - Free Online Color Tool | ColorKits',
    description: 'Apply ui screenshot palette effects to colors and images.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'UI Screenshot Palette - Free Online Color Tool | ColorKits',
    description: 'Apply ui screenshot palette effects to colors and images.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
