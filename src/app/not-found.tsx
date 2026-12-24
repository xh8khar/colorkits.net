import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '404 — Page Not Found',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <div className="hero-mesh flex min-h-[70vh] flex-1 items-center justify-center px-4 py-16 animate-fade-in">
      <div className="relative mx-auto w-full max-w-md text-center">
        <div className="mx-auto mb-7 flex w-fit -space-x-2">
          {['#f43f5e', '#fb923c', '#facc15', '#34d399', '#38bdf8', '#8b5cf6'].map((color, i) => (
            <span
              key={color}
              className="h-9 w-9 rounded-full border-[3px] border-[var(--bg)] shadow-sm"
              style={{ backgroundColor: color, transform: `translateY(${i % 2 ? 4 : 0}px)` }}
            />
          ))}
        </div>
        <p className="text-gradient text-7xl font-extrabold tracking-tight sm:text-8xl">404</p>
        <h1 className="heading-display mt-4 text-2xl font-bold text-slate-900 dark:text-white">This page wandered off the palette</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          The page you are looking for does not exist or has been moved. Head back home to find all {''}
          <Link href="/#tools" className="font-semibold text-rose-500 hover:text-rose-600">color tools</Link>.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-rose-500/25 transition-colors hover:bg-rose-600"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Back to Home
          </Link>
          <Link
            href="/#tools"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-[var(--border-strong)] dark:text-slate-200"
          >
            Browse tools
          </Link>
        </div>
      </div>
    </div>
  )
}
