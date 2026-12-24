import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/about/' },
  title: 'About',
  description: 'ColorKits is a free collection of browser-based color tools for developers.',

  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/about/',
    title: 'About | ColorKits',
    description: 'ColorKits is a free collection of browser-based color tools for developers.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'About | ColorKits',
    description: 'ColorKits is a free collection of browser-based color tools for developers.',
  },}

export default function AboutPage() {
  return (
    <div className="animate-fade-in">
      <section className="hero-mesh border-b border-[var(--border)]">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-rose-600 shadow-soft dark:text-rose-400">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            ColorKits
          </p>
          <h1 className="heading-display mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">About ColorKits</h1>
        </div>
      </section>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
      <div className="prose prose-slate dark:prose-invert max-w-none">
        <p>ColorKits is a free collection of browser-based color tools for developers. Convert between color formats, generate palettes, check contrast ratios, and more.</p>
        <p>Every tool runs entirely in your browser using JavaScript. Nothing you paste or upload is ever sent to a server — which makes ColorKits safe to use with sensitive or proprietary design work.</p>
        <h2>Why ColorKits?</h2>
        <ul>
          <li><strong>Privacy first</strong> — All processing happens client-side. No data leaves your device.</li>
          <li><strong>Blazing fast</strong> — Tools run instantly with no network round-trip.</li>
          <li><strong>Completely free</strong> — No subscriptions, no hidden costs, no credit card required.</li>
          <li><strong>No sign-up</strong> — Start using any tool immediately, no account needed.</li>
        </ul>
      </div>
      </div>
    </div>
  )
}
