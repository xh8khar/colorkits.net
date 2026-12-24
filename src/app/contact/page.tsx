import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/contact/' },
  title: 'Contact',
  description: 'Get in touch with the ColorKits team.',

  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/contact/',
    title: 'Contact | ColorKits',
    description: 'Get in touch with the ColorKits team.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Contact | ColorKits',
    description: 'Get in touch with the ColorKits team.',
  },
}

export default function ContactPage() {
  return (
    <div className="animate-fade-in">
      <section className="hero-mesh border-b border-[var(--border)]">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-rose-600 shadow-soft dark:text-rose-400">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            Contact
          </p>
          <h1 className="heading-display mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Contact Us</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Have a question, suggestion, or found a bug? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <a
          href="mailto:contact@colorkits.net"
          className="card-hover group flex items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
        >
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-fuchsia-500 text-white shadow-sm shadow-rose-500/25">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M4 6h16v12H4zM4 7l8 6 8-6" />
              </svg>
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Email us</p>
              <p className="mt-0.5 font-semibold text-slate-900 transition-colors group-hover:text-rose-600 dark:text-white dark:group-hover:text-rose-400">
                contact@colorkits.net
              </p>
            </div>
          </div>
          <span aria-hidden="true" className="text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-rose-500 dark:text-slate-600">→</span>
        </a>
      </div>
    </div>
  )
}
