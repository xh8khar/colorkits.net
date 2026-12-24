'use client'

import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'

export function CopyIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  )
}

export function CheckIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
    </svg>
  )
}

export function useCopyValue() {
  const { addToast } = useToast()
  const [copiedKey, setCopiedKey] = useState('')
  const copy = useCallback(async (value: string, label?: string) => {
    if (!value) return
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(label ?? value)
      addToast(label ? `Copied ${label}` : `Copied ${value}`, 'success')
      setTimeout(() => setCopiedKey(''), 1500)
    } catch {
      addToast('Failed to copy', 'error')
    }
  }, [addToast])
  return { copy, copiedKey }
}

export function readableText(hex: string): string {
  const h = hex.replace('#', '')
  const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h
  const r = parseInt(full.slice(0, 2), 16) || 0
  const g = parseInt(full.slice(2, 4), 16) || 0
  const b = parseInt(full.slice(4, 6), 16) || 0
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return lum > 0.6 ? '#0f172a' : '#ffffff'
}

export function letterOf(name: string): string {
  const ch = name.trim().charAt(0).toUpperCase()
  return /[A-Z]/.test(ch) ? ch : '#'
}

const LETTER_KEYS = ['#', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')]

export function SearchField({ value, onChange, placeholder, ariaLabel, className = '' }: {
  value: string
  onChange: (value: string) => void
  placeholder: string
  ariaLabel: string
  className?: string
}) {
  return (
    <div className={`relative ${className}`}>
      <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 dark:text-slate-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-400 dark:focus:border-rose-500 transition"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 dark:text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  )
}

export function AlphabetFilter({ names, active, onChange }: {
  names: string[]
  active: string
  onChange: (key: string) => void
}) {
  const counts = useMemo(() => {
    const map = new Map<string, number>()
    names.forEach(name => {
      const key = letterOf(name)
      map.set(key, (map.get(key) ?? 0) + 1)
    })
    return map
  }, [names])

  const keys = ['ALL', ...LETTER_KEYS.filter(key => (counts.get(key) ?? 0) > 0)]

  return (
    <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0" role="group" aria-label="Filter by first letter">
      {keys.map(key => {
        const count = key === 'ALL' ? names.length : counts.get(key) ?? 0
        const isActive = active === key
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            aria-pressed={isActive}
            className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
              isActive
                ? 'border-rose-500 bg-rose-500 text-white shadow-sm'
                : 'border-[var(--border)] bg-[var(--surface)] text-slate-600 dark:text-slate-300 hover:border-rose-300 dark:hover:border-rose-700 hover:text-rose-600 dark:hover:text-rose-400'
            }`}
          >
            <span>{key === 'ALL' ? 'All' : key}</span>
            <span className={`text-[9px] font-medium tabular-nums ${isActive ? 'text-rose-100' : 'text-slate-500 dark:text-slate-400'}`}>{count}</span>
          </button>
        )
      })}
    </div>
  )
}

export function ColorCodeCard({ name, hex, rows }: {
  name: string
  hex: string
  rows: { label: string; value: string }[]
}) {
  const { copy, copiedKey } = useCopyValue()
  const fg = readableText(hex)

  return (
    <article className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm overflow-hidden hover:shadow-md hover:border-[var(--border-strong)] transition-all">
      <div className="relative h-28 sm:h-32 p-4 flex flex-col justify-between" style={{ backgroundColor: hex, color: fg }}>
        <div className="flex items-start justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider opacity-80">{name}</span>
          <button
            onClick={() => copy(hex, `${name} HEX`)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[10px] font-semibold transition-colors cursor-pointer ${fg === '#ffffff' ? 'bg-white/15 hover:bg-white/25' : 'bg-black/10 hover:bg-black/20'}`}
          >
            {copiedKey === `${name} HEX` ? <CheckIcon className="w-3 h-3" /> : <CopyIcon className="w-3 h-3" />}
            Copy HEX
          </button>
        </div>
        <span className="font-mono text-2xl font-bold tracking-tight">{hex.toUpperCase()}</span>
      </div>
      <div className="p-1.5">
        {rows.map(row => (
          <div key={row.label} className="flex items-center gap-2 rounded-lg px-2.5 py-2 hover:bg-[var(--bg-secondary)]/60 transition-colors">
            <span className="w-10 shrink-0 text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{row.label}</span>
            <span className="flex-1 min-w-0 truncate text-xs font-mono text-slate-700 dark:text-slate-200">{row.value}</span>
            <button
              onClick={() => copy(row.value, `${name} ${row.label}`)}
              aria-label={`Copy ${name} ${row.label}`}
              title={`Copy ${row.label}`}
              className={`shrink-0 rounded-md p-1.5 transition-colors cursor-pointer ${
                copiedKey === `${name} ${row.label}`
                  ? 'text-emerald-500'
                  : 'text-slate-500 dark:text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10'
              }`}
            >
              {copiedKey === `${name} ${row.label}` ? <CheckIcon className="w-3.5 h-3.5" /> : <CopyIcon className="w-3.5 h-3.5" />}
            </button>
          </div>
        ))}
      </div>
    </article>
  )
}

export function CodeBlock({ title, filename, language, code }: {
  title: string
  filename?: string
  language?: string
  code: string
}) {
  const { copy, copiedKey } = useCopyValue()
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 border-b border-[var(--border)] bg-[var(--bg-secondary)]/70">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h2>
          {filename && <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">{filename}</p>}
        </div>
        <div className="flex items-center gap-2">
          {language && (
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{language}</span>
          )}
          <Button size="sm" variant="secondary" onClick={() => copy(code, `${title} CSS`)} icon={copiedKey === `${title} CSS` ? <CheckIcon /> : <CopyIcon />}>
            {copiedKey === `${title} CSS` ? 'Copied' : 'Copy'}
          </Button>
        </div>
      </div>
      <pre className="p-4 sm:p-5 bg-slate-950 text-slate-100 font-mono text-xs leading-relaxed overflow-x-auto">{code}</pre>
    </section>
  )
}

export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="space-y-2.5">
      {items.map((item, i) => (
        <details key={item.q} open={i === 0} className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden open:border-rose-200 dark:open:border-rose-500/30 transition-colors">
          <summary className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">{item.q}</span>
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-slate-500 dark:text-slate-400 transition-all group-open:rotate-180 group-open:border-rose-500 group-open:bg-rose-500 group-open:text-white">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
            </span>
          </summary>
          <div className="px-4 pb-4 -mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.a}</div>
        </details>
      ))}
    </div>
  )
}

const heroAccents = {
  rose: { badge: 'text-rose-200', glow1: '#f43f5e', glow2: '#fb923c' },
  indigo: { badge: 'text-indigo-200', glow1: '#6366f1', glow2: '#22d3ee' },
  emerald: { badge: 'text-emerald-200', glow1: '#10b981', glow2: '#f43f5e' },
} as const

export function ReferenceHubHero({ eyebrow, title, description, accent = 'rose', stats, images, media = 'crest' }: {
  eyebrow: string
  title: string
  description: string
  accent?: keyof typeof heroAccents
  stats: { value: string; label: string }[]
  images: { src: string; alt: string }[]
  media?: 'crest' | 'flag'
}) {
  const a = heroAccents[accent]
  return (
    <header className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-28 -left-24 h-80 w-80 rounded-full blur-3xl opacity-30" style={{ background: a.glow1 }} />
        <div className="absolute -bottom-32 right-1/4 h-80 w-80 rounded-full blur-3xl opacity-25" style={{ background: a.glow2 }} />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />
      </div>
      <div className="relative grid grid-cols-1 gap-6 p-4 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="min-w-0 lg:col-span-7">
          <span className={`inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider sm:text-[11px] ${a.badge}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-white/80 animate-pulse" />
            {eyebrow}
          </span>
          <h1 className="mt-3 break-words text-[1.85rem] font-extrabold leading-[1.08] tracking-tight sm:mt-4 sm:text-5xl">{title}</h1>
          <p className="mt-3 max-w-2xl text-[13px] leading-relaxed text-slate-300 sm:mt-4 sm:text-base">{description}</p>
          <div className={`mt-5 gap-3 sm:mt-7 sm:flex sm:flex-wrap sm:gap-x-8 sm:gap-y-4 ${stats.length === 4 ? 'grid grid-cols-2' : 'grid grid-cols-3'}`}>
            {stats.map(stat => (
              <div key={stat.label} className="min-w-0">
                <div className="text-lg font-bold tracking-tight text-white sm:text-2xl">{stat.value}</div>
                <div className="mt-0.5 text-[9px] font-semibold uppercase leading-snug tracking-wider text-slate-400 sm:text-[11px]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex w-full items-center justify-start sm:justify-end lg:col-span-5">
          <div className="grid w-full grid-cols-6 gap-1.5 sm:max-w-[320px] sm:grid-cols-3 sm:gap-2.5">
            {images.slice(0, 6).map((image, i) => (
              <div
                key={image.src}
                className={`${media === 'flag' ? 'aspect-[3/2]' : 'aspect-square'} ${i % 2 === 1 ? 'sm:translate-y-3' : ''} flex items-center justify-center rounded-lg border border-white/10 bg-white p-1 shadow-lg shadow-black/30 sm:rounded-2xl sm:p-2`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  width={160}
                  height={160}
                  className="h-full w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}

export function DetailHero({ eyebrow, title, description, colors, hexList, cssVars, accent = 'rose' }: {
  eyebrow: string
  title: string
  description: ReactNode
  colors: { hex: string; name: string }[]
  hexList: string
  cssVars: string
  accent?: keyof typeof heroAccents
}) {
  const { copy, copiedKey } = useCopyValue()
  const a = heroAccents[accent]
  const glow1 = colors[0]?.hex ?? a.glow1
  const glow2 = colors[1]?.hex ?? a.glow2

  return (
    <header className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-28 -left-20 h-80 w-80 rounded-full blur-3xl opacity-30" style={{ background: glow1 }} />
        <div className="absolute -bottom-32 right-0 h-80 w-80 rounded-full blur-3xl opacity-25" style={{ background: glow2 }} />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />
      </div>
      <div className="relative p-5 sm:p-10">
        <span className={`inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider ${a.badge}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
          {eyebrow}
        </span>
        <h1 className="mt-3 sm:mt-4 text-[1.75rem] leading-[1.1] sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-4xl">{title}</h1>
        <div className="mt-3 sm:mt-4 max-w-3xl text-sm sm:text-base text-slate-300 leading-relaxed">{description}</div>
        <div className="mt-5 sm:mt-6 flex flex-wrap gap-2 sm:gap-2.5">
          <button
            onClick={() => copy(hexList, 'all HEX codes')}
            className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl bg-rose-500 hover:bg-rose-600 px-3 sm:px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-rose-950/40 transition-colors cursor-pointer"
          >
            {copiedKey === 'all HEX codes' ? <CheckIcon className="w-4 h-4" /> : <CopyIcon className="w-4 h-4" />}
            {copiedKey === 'all HEX codes' ? 'Copied all HEX' : 'Copy all HEX codes'}
          </button>
          <button
            onClick={() => copy(cssVars, 'CSS variables')}
            className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 hover:bg-white/20 px-3 sm:px-4 py-2.5 text-xs font-semibold text-white backdrop-blur transition-colors cursor-pointer"
          >
            {copiedKey === 'CSS variables' ? <CheckIcon className="w-4 h-4" /> : <CopyIcon className="w-4 h-4" />}
            {copiedKey === 'CSS variables' ? 'Copied CSS variables' : 'Copy CSS variables'}
          </button>
        </div>
        {colors.length > 0 && (
          <div className="mt-6 sm:mt-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Palette — tap any color to copy its HEX</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {colors.map(color => {
                const fg = readableText(color.hex)
                const isCopied = copiedKey === color.hex
                return (
                  <button
                    key={color.hex}
                    onClick={() => copy(color.hex)}
                    title={`Copy ${color.name} ${color.hex}`}
                    className="group flex-1 min-w-[120px] rounded-xl border border-white/10 p-3 text-left transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/30 cursor-pointer"
                    style={{ backgroundColor: color.hex, color: fg }}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate text-[11px] font-semibold uppercase tracking-wider opacity-80">{color.name}</span>
                      {isCopied ? <CheckIcon className="w-3.5 h-3.5 shrink-0" /> : <CopyIcon className="w-3.5 h-3.5 shrink-0 opacity-50 group-hover:opacity-100 transition-opacity" />}
                    </span>
                    <span className="mt-1 block font-mono text-sm font-bold">{color.hex.toUpperCase()}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
