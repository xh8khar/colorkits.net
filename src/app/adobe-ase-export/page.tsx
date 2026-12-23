import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Adobe ASE Export - Free Online Color Tool',
  description: 'Export color palettes as Adobe Swatch Exchange (.ase) files. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/adobe-ase-export/' },
  keywords: ['adobe ase export', 'adobe ase export tool', 'adobe ase export online', 'color exporter', 'design export tool'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/adobe-ase-export/',
    title: 'Adobe ASE Export - Free Online Color Tool | ColorKits',
    description: 'Export adobe ase export in multiple formats for your projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Adobe ASE Export - Free Online Color Tool | ColorKits',
    description: 'Export adobe ase export in multiple formats for your projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
