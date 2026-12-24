import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/cookies/' },
  title: 'Cookie Policy',
  description: 'ColorKits cookie policy.',

  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/cookies/',
    title: 'Cookie Policy | ColorKits',
    description: 'ColorKits cookie policy.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Cookie Policy | ColorKits',
    description: 'ColorKits cookie policy.',
  },}

export default function CookiesPage() {
  return (
    <div className="animate-fade-in">
      <section className="hero-mesh border-b border-[var(--border)]">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-rose-600 shadow-soft dark:text-rose-400">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            ColorKits
          </p>
          <h1 className="heading-display mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Cookie Policy</h1>
        </div>
      </section>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
      <div className="prose prose-slate dark:prose-invert max-w-none">
        <p>Last updated: December 2026</p>
        <h2>Essential storage</h2>
        <p>ColorKits stores your light/dark theme preference and your cookie consent choice in your browser&apos;s local storage. These are required for the site to work and remember your preferences.</p>
        <h2>Analytics cookies (optional)</h2>
        <p>With your consent, we use Google Analytics 4 (cookies beginning with <code>_ga</code>) to measure page views and understand how visitors use ColorKits. This data is aggregated and used only to improve the site.</p>
        <h2>Advertising cookies (optional)</h2>
        <p>With your consent, we use Google AdSense to display ads. Google and its partners may use cookies (such as the DoubleClick DART cookie) to serve and personalise ads based on your visits to this and other websites. You can opt out of personalised advertising at <a href="https://adssettings.google.com" className="text-rose-500" rel="noopener noreferrer" target="_blank">Google Ads Settings</a>.</p>
        <h2>Managing your consent</h2>
        <p>Optional analytics and advertising cookies are denied by default and are only enabled after you click &ldquo;Accept all&rdquo; in the consent banner. You can change or withdraw your choice at any time using the &ldquo;Cookie Settings&rdquo; link in the footer. Rejecting optional cookies never affects the colour tools.</p>
        <h2>Third-party privacy policies</h2>
        <p>Google&apos;s handling of data is described at <a href="https://policies.google.com/technologies/partner-sites" className="text-rose-500" rel="noopener noreferrer" target="_blank">policies.google.com/technologies/partner-sites</a>.</p>
      </div>
      </div>
    </div>
  )
}
