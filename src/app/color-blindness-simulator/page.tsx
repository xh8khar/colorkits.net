import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Color Blindness Simulator - Free Online Color Tool',
  description: 'Simulate color vision deficiencies to design for accessibility. Free online color blindness simulator for designers and developers. Preview how your designs appear to users with color blindness and other visual impairments.',
  alternates: { canonical: '/color-blindness-simulator/' },
  keywords: ['color blindness simulator', 'color blindness simulator online', 'color blindness simulator', 'accessibility testing tool', 'color vision deficiency simulator'],
  openGraph: {
    url: 'https://www.colorkits.net/color-blindness-simulator/',
    title: 'Color Blindness Simulator - Free Online Color Tool | ColorKits',
    description: 'Simulate color vision deficiencies to design for accessibility.',
  },
  twitter: {
    title: 'Color Blindness Simulator - Free Online Color Tool | ColorKits',
    description: 'Simulate color vision deficiencies to design for accessibility.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
