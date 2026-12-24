'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import ToolGrid, { type HomeCategory } from './ToolGrid'
import { ToolIcon } from './ToolCard'
import { CATEGORY_META, getCategoryMeta } from './categories'
import { tools } from '@/lib/navigation'

const popularIds = [
  'ncs-color-finder',
  'lab-color-picker',
  'cmyk-color-picker',
  'transparent-color-picker',
  'color-playground',
  'square-palette',
  'metallic-gradient-generator',
  'json-color-converter',
]

const quickSearches = ['HEX to RGB', 'Palette generator', 'Contrast checker', 'Gradient']

const heroSwatches = [
  { hex: '#F43F5E', name: 'Rose' },
  { hex: '#FB923C', name: 'Tangerine' },
  { hex: '#FACC15', name: 'Sunflower' },
  { hex: '#34D399', name: 'Mint' },
  { hex: '#818CF8', name: 'Violet' },
]

const brandSwatches = ['#F43F5E', '#FB923C', '#FACC15', '#34D399', '#818CF8']

export default function HomeContent() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<HomeCategory>('all')
  const searchRef = useRef<HTMLInputElement>(null)
  const toolsRef = useRef<HTMLElement>(null)

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null
      const isTyping = target && (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable)

      if (e.key === '/' && !isTyping) {
        e.preventDefault()
        searchRef.current?.focus()
      }

      if (e.key === 'Escape' && document.activeElement === searchRef.current) {
        setSearchQuery('')
        searchRef.current?.blur()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const popularTools = useMemo(
    () => popularIds.map(id => tools.find(t => t.id === id)).filter(Boolean),
    []
  )

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: tools.length }
    for (const tool of tools) counts[tool.category] = (counts[tool.category] || 0) + 1
    return counts
  }, [])

  const stats = useMemo(
    () => [
      { value: tools.length.toLocaleString('en-US'), label: 'free tools' },
      { value: '100%', label: 'browser-based' },
      { value: '0', label: 'uploads' },
      { value: '0', label: 'sign-ups' },
    ],
    []
  )

  const isSearching = searchQuery.trim() !== ''

  function scrollToTools() {
    requestAnimationFrame(() => toolsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  function handleSearchChange(value: string) {
    setSearchQuery(value)
    if (value.trim()) setActiveCategory('all')
  }

  function handleQuickSearch(query: string) {
    setSearchQuery(query)
    setActiveCategory('all')
    scrollToTools()
  }

  function handleCategorySelect(category: HomeCategory) {
    setActiveCategory(category)
    scrollToTools()
  }

  function resetFilters() {
    setSearchQuery('')
    setActiveCategory('all')
  }

  return (
    <div className="animate-fade-in">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="hero-mesh relative overflow-hidden border-b border-[var(--border)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="bg-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,black,transparent)]" />
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-rose-400/20 blur-3xl dark:bg-rose-500/15" />
          <div className="absolute -right-20 top-0 h-80 w-80 rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-500/15" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 py-1.5 pl-2 pr-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 shadow-soft backdrop-blur dark:text-slate-300">
              <span className="flex items-center gap-1 rounded-full bg-[var(--bg-secondary)] px-1.5 py-1" aria-hidden="true">
                {brandSwatches.map(hex => (
                  <span key={hex} className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: hex }} />
                ))}
              </span>
              {tools.length} free browser tools
            </p>

            <h1 className="heading-display mt-6 max-w-2xl text-4xl font-extrabold leading-[1.05] text-slate-900 dark:text-white sm:text-5xl lg:text-[3.65rem]">
              Every color tool you need,{' '}
              <span className="text-gradient">right in your browser.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              Convert HEX, RGB, HSL and modern color spaces, build palettes, check contrast and sample images — {tools.length} focused tools for designers and developers. No account, no uploads, no friction.
            </p>

            <div className="mt-8 max-w-xl">
              <div className="group relative">
                <div aria-hidden="true" className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-rose-500/25 via-fuchsia-500/25 to-violet-500/25 opacity-0 blur transition-opacity duration-300 group-focus-within:opacity-100" />
                <div className="relative">
                  <svg className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-500 dark:text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    ref={searchRef}
                    type="text"
                    value={searchQuery}
                    onChange={e => handleSearchChange(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        scrollToTools()
                      }
                    }}
                    placeholder="Search tools by name or task…"
                    aria-label="Search color tools"
                    className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] py-4 pl-11 pr-14 text-sm text-slate-900 shadow-lift outline-none transition-all placeholder:text-slate-400 focus:border-rose-400 focus:ring-4 focus:ring-rose-500/10 sm:text-[15px] dark:text-white"
                  />
                  {searchQuery ? (
                    <button
                      type="button"
                      onClick={() => { setSearchQuery(''); searchRef.current?.focus() }}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 transition-colors hover:bg-[var(--bg-secondary)] hover:text-slate-700 dark:hover:text-slate-200"
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  ) : (
                    <kbd className="pointer-events-none absolute right-3.5 top-1/2 hidden -translate-y-1/2 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] px-2 py-1 font-mono text-[11px] text-slate-500 dark:text-slate-400 sm:block">
                      /
                    </kbd>
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">Try</span>
                {quickSearches.map(query => (
                  <button
                    key={query}
                    type="button"
                    onClick={() => handleQuickSearch(query)}
                    className="cursor-pointer rounded-full border border-[var(--border)] bg-[var(--surface)]/70 px-3 py-1.5 text-xs font-medium text-slate-600 backdrop-blur transition-all hover:border-rose-300 hover:text-rose-600 dark:text-slate-300 dark:hover:border-rose-500/40 dark:hover:text-rose-400"
                  >
                    {query}
                  </button>
                ))}
              </div>
            </div>

            <dl className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              {stats.map(stat => (
                <div key={stat.label} className="flex items-baseline gap-1.5">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="text-sm text-slate-500 dark:text-slate-400">
                    <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">{stat.value}</span> {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Hero palette preview */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-md">
              <div aria-hidden="true" className="absolute -inset-4 rounded-[2.2rem] bg-gradient-to-br from-rose-500/20 via-fuchsia-500/15 to-violet-500/20 blur-2xl" />

              <div className="relative rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-lift sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 via-fuchsia-500 to-violet-500 text-white shadow-sm">
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 0-5H13a1.5 1.5 0 0 1 0-3h3a5 5 0 0 0 0-10h-4Z" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Palette no. 07</p>
                      <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">Aurora Rose</h2>
                    </div>
                  </div>
                  <span className="rounded-full border border-[var(--border)] px-2.5 py-1 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                    5 colors
                  </span>
                </div>

                <div className="mt-5 space-y-2">
                  {heroSwatches.map((swatch, index) => (
                    <div key={swatch.hex} className="group flex items-center gap-3">
                      <span className="w-5 font-mono text-[10px] text-slate-500 dark:text-slate-400">0{index + 1}</span>
                      <span
                        className="h-11 flex-1 rounded-xl border border-black/5 shadow-inner transition-transform duration-200 group-hover:scale-[1.015] dark:border-white/10"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span className="w-[5.75rem] text-right">
                        <span className="block font-mono text-[11px] font-medium text-slate-700 dark:text-slate-200">{swatch.hex}</span>
                        <span className="block text-[10px] text-slate-500 dark:text-slate-400">{swatch.name}</span>
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Sample text — <span className="font-semibold text-slate-800 dark:text-slate-200">clear &amp; readable</span>
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="m5 13 4 4L19 7" />
                    </svg>
                    AA 4.8:1
                  </span>
                </div>
              </div>

              <div className="animate-float absolute -left-3 -bottom-6 hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 px-4 py-3 shadow-lift backdrop-blur sm:block">
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">HEX → RGB</p>
                <p className="mt-1 font-mono text-xs font-medium text-slate-700 dark:text-slate-200">#F43F5E → 244, 63, 94</p>
              </div>

              <div className="absolute -right-2 -top-5 hidden items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 px-3.5 py-2.5 shadow-lift backdrop-blur md:flex">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-500 text-white">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </span>
                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">Live conversion</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Popular tools ─────────────────────────────────────── */}
      {!isSearching && (
        <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 sm:pt-20 lg:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-600 dark:text-rose-400">
                <span className="h-px w-6 bg-rose-500/70" aria-hidden="true" />
                Most used
              </p>
              <h2 className="heading-display mt-2.5 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">Popular tools</h2>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">A good place to start if you are not sure where to begin.</p>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {popularTools.map((tool, index) => {
              if (!tool) return null
              const meta = getCategoryMeta(tool.category)
              return (
                <Link
                  key={tool.id}
                  href={tool.slug}
                  className="card-hover group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${meta.accent.icon}`}>
                      <ToolIcon icon={tool.icon} />
                    </span>
                    <span className="font-mono text-[11px] font-medium text-slate-300 dark:text-slate-600">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[15px] font-semibold text-slate-900 transition-colors group-hover:text-rose-600 dark:text-white dark:group-hover:text-rose-400">
                    {tool.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 flex-1 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
                    {tool.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-500 transition-colors group-hover:text-rose-600 dark:text-slate-400 dark:group-hover:text-rose-400">
                    Open tool <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </Link>
              )
            })}
          </div>
        </section>
      )}

      {/* ── Categories ────────────────────────────────────────── */}
      {!isSearching && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-600 dark:text-rose-400">
                <span className="h-px w-6 bg-rose-500/70" aria-hidden="true" />
                Collections
              </p>
              <h2 className="heading-display mt-2.5 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">Browse by category</h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
                Nine focused collections, arranged the way designers and developers actually work.
              </p>
            </div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{tools.length} tools across {CATEGORY_META.length} categories</span>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORY_META.map(category => (
              <button
                key={category.value}
                type="button"
                onClick={() => handleCategorySelect(category.value)}
                className="card-hover group flex cursor-pointer items-start gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-left"
              >
                <span className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${category.accent.icon}`}>
                  <ToolIcon icon={category.icon} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900 transition-colors group-hover:text-rose-600 dark:text-white dark:group-hover:text-rose-400">
                      {category.label}
                    </span>
                    <span className="rounded-full bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {categoryCounts[category.value] ?? 0}
                    </span>
                  </span>
                  <span className="mt-1.5 block text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
                    {category.description}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-slate-500 transition-colors group-hover:text-rose-600 dark:text-slate-400 dark:group-hover:text-rose-400">
                    Browse tools <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ── All tools ─────────────────────────────────────────── */}
      <section
        ref={toolsRef}
        id="tools"
        className="scroll-mt-20 border-t border-[var(--border)] bg-[var(--bg-secondary)]/60"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-600 dark:text-rose-400">
                <span className="h-px w-6 bg-rose-500/70" aria-hidden="true" />
                Full library
              </p>
              <h2 className="heading-display mt-2.5 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                {isSearching ? 'Search results' : 'All color tools'}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
                {isSearching
                  ? <>Results for <span className="font-semibold text-slate-700 dark:text-slate-200">“{searchQuery.trim()}”</span> across the full library.</>
                  : 'Filter by category or scan the complete library. Every tool is free and runs entirely in your browser.'}
              </p>
            </div>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              {tools.length} tools available
            </span>
          </div>

          <ToolGrid
            searchQuery={searchQuery}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onReset={resetFilters}
          />
        </div>
      </section>

      {/* ── Closing CTA ───────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-10 text-white sm:px-10 sm:py-12">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -left-16 -top-20 h-64 w-64 rounded-full bg-rose-500/30 blur-3xl" />
            <div className="absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-violet-500/30 blur-3xl" />
            <div className="bg-grid absolute inset-0 opacity-[0.08]" />
          </div>
          <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-300">Learn &amp; discover</p>
              <h2 className="heading-display mt-2 text-2xl font-bold sm:text-3xl">Level up your color workflow.</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Guides on color spaces, WCAG contrast, palettes and design tokens — written for people who ship interfaces.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <Link href="/learn/" className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-rose-50">
                Read guides <span aria-hidden="true">→</span>
              </Link>
              <Link href="/blog/" className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20">
                Visit the blog
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
