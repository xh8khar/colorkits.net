import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Tritanopia Simulator - Free Online Color Tool',
  description: 'Simulate color vision deficiencies to design for accessibility. Free online tritanopia simulator for designers and developers. Preview how your designs appear to users with color blindness and other visual impairments.',
  alternates: { canonical: '/tritanopia-simulator/' },
  keywords: ['tritanopia simulator', 'tritanopia simulator online', 'color blindness simulator', 'accessibility testing tool', 'color vision deficiency simulator'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/tritanopia-simulator/',
    title: 'Tritanopia Simulator - Free Online Color Tool | ColorKits',
    description: 'Simulate color vision deficiencies to design for accessibility.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Tritanopia Simulator - Free Online Color Tool | ColorKits',
    description: 'Simulate color vision deficiencies to design for accessibility.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
