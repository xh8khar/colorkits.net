import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Monochrome Preview - Free Online Color Tool',
  description: 'Preview monochrome preview in real-time for your design projects. Free online monochrome preview for designers and developers. Visualize colors and gradients in different contexts with instant updates.',
  alternates: { canonical: '/monochrome-preview/' },
  keywords: ['monochrome preview', 'monochrome preview preview', 'monochrome preview tool', 'monochrome preview online', 'color preview'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/monochrome-preview/',
    title: 'Monochrome Preview - Free Online Color Tool | ColorKits',
    description: 'Preview monochrome preview in real-time for your design projects.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Monochrome Preview - Free Online Color Tool | ColorKits',
    description: 'Preview monochrome preview in real-time for your design projects.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
