import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Adobe ASE Export - Free Online Color Tool',
  description: 'Export color palettes as Adobe Swatch Exchange (.ase) files. Free browser-based tool — instant results, no sign-up, nothing uploaded.',
  alternates: { canonical: '/adobe-ase-export/' },
  keywords: ['adobe ase export', 'adobe ase export tool', 'adobe ase export online', 'color exporter', 'design export tool'],
  openGraph: {
    url: 'https://www.colorkits.net/adobe-ase-export/',
    title: 'Adobe ASE Export - Free Online Color Tool | ColorKits',
    description: 'Export adobe ase export in multiple formats for your projects.',
  },
  twitter: {
    title: 'Adobe ASE Export - Free Online Color Tool | ColorKits',
    description: 'Export adobe ase export in multiple formats for your projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
