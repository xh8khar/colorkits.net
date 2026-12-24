import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/privacy/' },
  title: 'Privacy Policy',
  description: 'ColorKits privacy policy — how we handle your data.',

  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/privacy/',
    title: 'Privacy Policy | ColorKits',
    description: 'ColorKits privacy policy — how we handle your data.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Privacy Policy | ColorKits',
    description: 'ColorKits privacy policy — how we handle your data.',
  },}

export default function PrivacyPage() {
  return (
    <div className="animate-fade-in">
      <section className="hero-mesh border-b border-[var(--border)]">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-rose-600 shadow-soft dark:text-rose-400">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            ColorKits
          </p>
          <h1 className="heading-display mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Privacy Policy</h1>
        </div>
      </section>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
      <div className="prose prose-slate dark:prose-invert max-w-none">
        <p>Last updated: December 2026</p>
        <h2>Information We Collect</h2>
        <p>We do not collect, store, or transmit any color data you paste or upload. All processing happens entirely in your browser using client-side JavaScript.</p>
        <h2>Cookies, Analytics and Advertising</h2>
        <p>We use essential browser storage for site functionality (your light/dark theme preference and cookie choices). With your consent, we also use Google Analytics 4 to understand how visitors use the site, and Google AdSense to display advertising that helps keep ColorKits free.</p>
        <p>Google, as a third-party vendor, may use cookies (including the DoubleClick DART cookie) to serve ads based on your prior visits to this and other websites. Google&apos;s use of advertising cookies enables it and its partners to serve ads based on your visits to our site and/or other sites on the Internet. You can learn more about how Google uses data at <a href="https://policies.google.com/technologies/partner-sites" className="text-rose-500" rel="noopener noreferrer" target="_blank">policies.google.com/technologies/partner-sites</a>, and opt out of personalised advertising at <a href="https://adssettings.google.com" className="text-rose-500" rel="noopener noreferrer" target="_blank">Google Ads Settings</a>.</p>
        <p>Optional analytics and advertising cookies are only enabled after you accept them in our consent banner. Until then, Google Consent Mode keeps analytics and advertising storage denied, so no analytics or advertising cookies are set.</p>
        <h2>Your Choices</h2>
        <p>You can accept or reject optional cookies at any time using the &ldquo;Cookie Settings&rdquo; link in the footer, or by clearing site data in your browser. Rejecting optional cookies does not affect any of the tools.</p>
        <h2>Data Security</h2>
        <p>No user data is stored on our servers. All conversions are 100% client-side.</p>
        <h2>Contact</h2>
        <p>Email: <a href="mailto:contact@colorkits.net" className="text-rose-500">contact@colorkits.net</a></p>
      </div>
      </div>
    </div>
  )
}
