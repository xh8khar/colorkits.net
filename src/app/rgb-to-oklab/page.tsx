import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'RGB to OKLab Converter - Free Online Color Tool',
  description: 'Convert RGB color values to OKLab color space instantly. Free online RGB to OKLab converter for perceptually uniform color representation in modern web development.',
  alternates: { canonical: '/rgb-to-oklab/' },
  keywords: ['rgb to oklab', 'rgb to oklab converter', 'rgb to oklab color', 'oklab color space', 'rgb converter'],
  openGraph: {
    url: 'https://www.colorkits.net/rgb-to-oklab/',
    title: 'RGB to OKLab Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGB color values to OKLab color space instantly.',
  },
  twitter: {
    title: 'RGB to OKLab Converter - Free Online Color Tool | ColorKits',
    description: 'Convert RGB color values to OKLab color space instantly.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
