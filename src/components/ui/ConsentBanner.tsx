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
      className="fixed inset-x-3 bottom-3 z-[90] mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:inset-x-6 sm:p-5 animate-fade-in"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-slate-600 dark:text-slate-300">
          <p className="font-semibold text-slate-900 dark:text-white">We value your privacy</p>
          <p className="mt-1">
            We use essential storage for your theme, and optional cookies for Google Analytics and advertising to improve the site.
            You can accept or reject optional cookies, and change your choice at any time via{' '}
            <Link href="/cookies/" className="text-rose-500 underline hover:text-rose-600">
              Cookie Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose('denied')}
            className="flex-1 sm:flex-none px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => choose('granted')}
            className="flex-1 sm:flex-none px-4 py-2 rounded-lg bg-rose-500 text-sm font-medium text-white hover:bg-rose-600 cursor-pointer"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  )
}
