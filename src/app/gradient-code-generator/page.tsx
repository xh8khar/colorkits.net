import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Gradient Code Generator - Free Online Color Tool',
  description: 'Create beautiful gradient code with customizable options. Free online gradient code generator for web developers and designers. Generate with real-time preview and CSS code export.',
  alternates: { canonical: '/gradient-code-generator/' },
  keywords: ['gradient code generator', 'css gradient code', 'gradient css generator', 'gradient code', 'copy gradient css'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/gradient-code-generator/',
    title: 'Gradient Code Generator - Free Online Color Tool | ColorKits',
    description: 'Create beautiful gradient code with customizable options.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Gradient Code Generator - Free Online Color Tool | ColorKits',
    description: 'Create beautiful gradient code with customizable options.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
