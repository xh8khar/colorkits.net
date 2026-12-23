import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/terms/' },
  title: 'Terms of Service',
  description: 'ColorKits terms of service.',

  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/terms/',
    title: 'Terms of Service | ColorKits',
    description: 'ColorKits terms of service.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Terms of Service | ColorKits',
    description: 'ColorKits terms of service.',
  },}

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Terms of Service</h1>
      <div className="prose prose-slate dark:prose-invert max-w-none">
        <p>By using ColorKits, you agree to these terms. All tools are provided free of charge. Tools are provided &quot;as is&quot; without warranty.</p>
      </div>
    </div>
  )
}
