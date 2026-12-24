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
    <div className="animate-fade-in">
      <section className="hero-mesh border-b border-[var(--border)]">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-rose-600 shadow-soft dark:text-rose-400">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            ColorKits
          </p>
          <h1 className="heading-display mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Terms of Service</h1>
        </div>
      </section>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
      <div className="prose prose-slate dark:prose-invert max-w-none">
        <p>By using ColorKits, you agree to these terms. All tools are provided free of charge. Tools are provided &quot;as is&quot; without warranty.</p>
      </div>
      </div>
    </div>
  )
}
