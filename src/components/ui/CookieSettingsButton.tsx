'use client'

export default function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('ck:open-consent'))}
      className={className ?? 'hover:text-rose-500 dark:hover:text-rose-400 transition-colors cursor-pointer'}
    >
      Cookie Settings
    </button>
  )
}
