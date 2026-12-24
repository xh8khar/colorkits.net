'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export const CONSENT_STORAGE_KEY = 'ck_consent'
export const CONSENT_EVENT = 'ck:open-consent'

type ConsentValue = 'granted' | 'denied'

function gtag(...args: unknown[]) {
  const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void }
  if (typeof w.gtag === 'function') w.gtag(...args)
  else (w.dataLayer = w.dataLayer || []).push(args)
}

export function applyConsent(value: ConsentValue) {
  gtag('consent', 'update', {
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
    analytics_storage: value,
  })
}

export function readConsent(): ConsentValue | null {
  try {
    const value = localStorage.getItem(CONSENT_STORAGE_KEY)
    return value === 'granted' || value === 'denied' ? value : null
  } catch {
    return null
  }
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(CONSENT_EVENT))
}

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const stored = readConsent()
    if (!stored) {
      const timer = setTimeout(() => setVisible(true), 600)
      return () => clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    function onOpen() {
      setVisible(true)
    }
    window.addEventListener(CONSENT_EVENT, onOpen)
    return () => window.removeEventListener(CONSENT_EVENT, onOpen)
  }, [])

  function choose(value: ConsentValue) {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, value)
    } catch {}
    applyConsent(value)
    setVisible(false)
    if (value === 'granted') {
      window.dispatchEvent(new Event('ck:consent-granted'))
    }
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookie consent"
      className="fixed inset-x-3 bottom-3 z-[90] mx-auto max-w-3xl animate-fade-in rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-lift sm:inset-x-6 sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 text-rose-500 sm:flex">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5Z" />
              <circle cx="8.5" cy="13" r="1" fill="currentColor" stroke="none" />
              <circle cx="12" cy="16.5" r="1" fill="currentColor" stroke="none" />
              <circle cx="15.5" cy="12.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <div className="text-sm text-slate-600 dark:text-slate-300">
            <p className="font-semibold text-slate-900 dark:text-white">We value your privacy</p>
            <p className="mt-1 leading-relaxed">
              We use essential storage for your theme, and optional cookies for Google Analytics and advertising to improve the site.
              You can accept or reject optional cookies, and change your choice at any time via{' '}
              <Link href="/cookies/" className="font-medium text-rose-500 underline decoration-rose-300 underline-offset-2 hover:text-rose-600">
                Cookie Policy
              </Link>
              .
            </p>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose('denied')}
            className="flex-1 cursor-pointer rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-[var(--bg-secondary)] sm:flex-none dark:text-slate-200"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => choose('granted')}
            className="flex-1 cursor-pointer rounded-xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-rose-500/25 transition-colors hover:bg-rose-600 sm:flex-none"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  )
}
