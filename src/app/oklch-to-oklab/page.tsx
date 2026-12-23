import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'OKLCH to OKLab Converter - Free Online Color Tool',
  description: 'Convert OKLCH colors to OKLab Cartesian values for gradients and color math. Free OKLCH to OKLab converter with live preview and copy-ready output.',
  alternates: { canonical: '/oklch-to-oklab/' },
  keywords: ['oklch to oklab', 'oklch to oklab converter', 'convert oklch to oklab', 'oklab converter', 'css color'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/oklch-to-oklab/',
    title: 'OKLCH to OKLab Converter - Free Online Color Tool | ColorKits',
    description: 'Convert OKLCH colors to OKLab coordinates for gradients and color math.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'OKLCH to OKLab Converter - Free Online Color Tool | ColorKits',
    description: 'Convert OKLCH colors to OKLab coordinates for gradients and color math.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
