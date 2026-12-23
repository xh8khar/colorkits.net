import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Protanopia Simulator - Free Online Color Tool',
  description: 'Simulate color vision deficiencies to design for accessibility. Free online protanopia simulator for designers and developers. Preview how your designs appear to users with color blindness and other visual impairments.',
  alternates: { canonical: '/protanopia-simulator/' },
  keywords: ['protanopia simulator', 'protanopia simulator online', 'color blindness simulator', 'accessibility testing tool', 'color vision deficiency simulator'],
  openGraph: {
    url: 'https://www.colorkits.net/protanopia-simulator/',
    title: 'Protanopia Simulator - Free Online Color Tool | ColorKits',
    description: 'Simulate color vision deficiencies to design for accessibility.',
  },
  twitter: {
    title: 'Protanopia Simulator - Free Online Color Tool | ColorKits',
    description: 'Simulate color vision deficiencies to design for accessibility.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
