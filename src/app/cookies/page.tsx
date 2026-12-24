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
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Cookie Policy</h1>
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
  )
}
