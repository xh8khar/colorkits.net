import type { Metadata } from 'next'
import ToolPageClient from './ToolPageClient'

export const metadata: Metadata = {
  title: 'Dashboard Accessibility Checker - Free Online Color Tool',
  description: 'Check dashboard contrast against WCAG accessibility standards. Free online dashboard accessibility checker for web developers and designers. Ensure your designs meet WCAG 2.2 AA and AAA requirements with detailed pass/fail analysis.',
  alternates: { canonical: '/dashboard-accessibility-checker/' },
  keywords: ['dashboard accessibility checker', 'dashboard accessibility checker tool', 'web accessibility contrast', 'wcag 2.2 compliance', 'accessibility checker'],
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/dashboard-accessibility-checker/',
    title: 'Dashboard Accessibility Checker - Free Online Color Tool | ColorKits',
    description: 'Check dashboard contrast against WCAG accessibility standards.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Dashboard Accessibility Checker - Free Online Color Tool | ColorKits',
    description: 'Check dashboard contrast against WCAG accessibility standards.',
  },
}

export default function Page() {
  return <ToolPageClient />
}
