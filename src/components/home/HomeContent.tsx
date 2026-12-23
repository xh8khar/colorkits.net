'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import ToolGrid, { type HomeCategory } from './ToolGrid'
import { ToolIcon } from './ToolCard'
import { CATEGORY_META } from './categories'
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

const stats = [
  { value: tools.length.toLocaleString('en-US'), label: 'free tools' },
  { value: '100%', label: 'browser-based' },
  { value: '0', label: 'uploads' },
  { value: '0', label: 'sign-ups' },
]

const quickSearches = ['HEX to RGB', 'Palette generator', 'Contrast checker', 'Gradient']

const heroSwatches = [
  { hex: '#F43F5E', name: 'Rose' },
  { hex: '#FB7185', name: 'Coral' },
  { hex: '#FBBF24', name: 'Amber' },
  { hex: '#34D399', name: 'Mint' },
  { hex: '#38BDF8', name: 'Sky' },
]

const brandSwatches = ['#F43F5E', '#FB7185', '#FBBF24', '#34D399', '#38BDF8']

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
    <div className="animate-fade-in bg-[#fbfaf8] text-stone-900 dark:bg-slate-950 dark:text-slate-100">
      <section className="border-b border-stone-200 dark:border-slate-800">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 pt-6 pb-14 sm:px-6 sm:pt-8 sm:pb-20 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:pt-10 lg:pb-24">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500 dark:text-slate-400">
              <span className="flex items-center gap-1" aria-hidden="true">
                {brandSwatches.map(hex => (
                  <span key={hex} className="h-2.5 w-2.5 rounded-[3px]" style={{ backgroundColor: hex }} />
                ))}
              </span>
              ColorKits · Free browser tools
            </p>

            <h1 className="mt-6 max-w-2xl font-serif text-4xl leading-[1.08] tracking-tight text-stone-900 dark:text-white sm:text-5xl lg:text-[3.4rem]">
              Every color tool you need,{' '}
              <span className="text-rose-600 dark:text-rose-400">right in the browser.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 dark:text-slate-300 sm:text-lg">
              Convert HEX, RGB, HSL and modern color spaces, build palettes, check contrast and sample images — {tools.length} focused tools for designers and developers, with no account and no uploads.
            </p>

            <div className="mt-8 max-w-xl">
              <div className="relative">
                <svg className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                  className="w-full rounded-xl border border-stone-300 bg-white py-3.5 pl-10 pr-12 text-sm text-stone-900 shadow-sm placeholder:text-stone-400 focus:border-rose-400 focus:outline-none focus:ring-4 focus:ring-rose-400/15 sm:text-[15px]"
                />
                {searchQuery ? (
                  <button
                    onClick={() => { setSearchQuery(''); searchRef.current?.focus() }}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700"
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                ) : (
                  <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-mono text-[11px] text-stone-400 sm:block">
                    /
                  </kbd>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1.5 text-sm">
                <span className="text-xs font-medium uppercase tracking-wider text-stone-400">Try</span>
                {quickSearches.map(query => (
                  <button
                    key={query}
                    onClick={() => handleQuickSearch(query)}
                    className="cursor-pointer font-medium text-stone-600 underline decoration-stone-300 underline-offset-4 transition-colors hover:text-rose-700 hover:decoration-rose-400 dark:text-slate-300 dark:decoration-slate-600 dark:hover:text-rose-400"
                  >
                    {query}
                  </button>
                ))}
              </div>
            </div>

            <dl className="mt-9 flex flex-wrap gap-x-5 gap-y-2 text-xs text-stone-500 dark:text-slate-400">
              {stats.map(stat => (
                <div key={stat.label} className="flex items-center gap-1.5">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd><span className="font-semibold text-stone-800 dark:text-slate-200">{stat.value}</span> {stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-md">
              <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-[0_20px_50px_-30px_rgba(28,25,23,0.35)] dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-400">Palette no. 07</p>
                    <h2 className="mt-1.5 font-serif text-2xl text-stone-900 dark:text-white">Aurora Rose</h2>
                  </div>
                  <span className="rounded-full border border-stone-200 px-2.5 py-1 text-[10px] font-medium text-stone-500 dark:border-slate-700 dark:text-slate-400">
                    5 colors
                  </span>
                </div>

                <div className="mt-5 space-y-2">
                  {heroSwatches.map((swatch, index) => (
                    <div key={swatch.hex} className="flex items-center gap-3">
                      <span className="w-5 font-mono text-[10px] text-stone-400">0{index + 1}</span>
                      <span
                        className="h-10 flex-1 rounded-md border border-black/5 dark:border-white/10"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span className="w-[5.5rem] text-right">
                        <span className="block font-mono text-[11px] text-stone-700 dark:text-slate-200">{swatch.hex}</span>
                        <span className="block text-[10px] text-stone-400">{swatch.name}</span>
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4 dark:border-slate-800">
                  <p className="text-xs text-stone-500 dark:text-slate-400">
                    Sample text — <span className="font-medium text-stone-800 dark:text-slate-200">clear &amp; readable</span>
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="m5 13 4 4L19 7" />
                    </svg>
                    AA 4.8:1
                  </span>
                </div>
              </div>

              <div className="ml-auto mt-3 w-fit rounded-xl border border-stone-200 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-stone-400">HEX → RGB</p>
                <p className="mt-1 font-mono text-xs text-stone-700 dark:text-slate-200">#F43F5E → 244, 63, 94</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!isSearching && (
        <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-rose-600 dark:text-rose-400">
                <span className="h-px w-6 bg-rose-500/70" aria-hidden="true" />
                Most used
              </p>
              <h2 className="mt-2.5 font-serif text-3xl tracking-tight text-stone-900 dark:text-white">Popular tools</h2>
            </div>
            <span className="text-xs text-stone-500 dark:text-slate-400">A good place to start if you are not sure where to begin.</span>
          </div>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 dark:border-slate-800 dark:bg-slate-800 sm:grid-cols-2">
            {popularTools.map((tool, index) => {
              if (!tool) return null
              return (
                <Link
                  key={tool.id}
                  href={tool.slug}
                  className="group flex gap-4 bg-white p-4 transition-colors hover:bg-stone-50 dark:bg-slate-900 dark:hover:bg-slate-800/60 sm:p-5"
                >
                  <span className="pt-0.5 font-mono text-[11px] text-stone-300 dark:text-slate-600">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-3">
                      <span className="truncate text-sm font-semibold text-stone-900 transition-colors group-hover:text-rose-700 dark:text-white dark:group-hover:text-rose-400">
                        {tool.name}
                      </span>
                      <span aria-hidden="true" className="text-stone-300 transition-all group-hover:translate-x-0.5 group-hover:text-rose-600 dark:text-slate-600 dark:group-hover:text-rose-400">→</span>
                    </span>
                    <span className="mt-1 block line-clamp-2 text-xs leading-relaxed text-stone-500 dark:text-slate-400">
                      {tool.description}
                    </span>
                  </span>
                </Link>
              )
            })}
          </div>
        </section>
      )}

      {!isSearching && (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-rose-600 dark:text-rose-400">
                <span className="h-px w-6 bg-rose-500/70" aria-hidden="true" />
                Collections
              </p>
              <h2 className="mt-2.5 font-serif text-3xl tracking-tight text-stone-900 dark:text-white">Browse by category</h2>
              <p className="mt-2 max-w-2xl text-sm text-stone-500 dark:text-slate-400">
                Nine focused collections, arranged the way designers and developers actually work.
              </p>
            </div>
            <span className="text-xs text-stone-500 dark:text-slate-400">{tools.length} tools across {CATEGORY_META.length} categories</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORY_META.map(category => (
              <button
                key={category.value}
                onClick={() => handleCategorySelect(category.value)}
                className="group flex cursor-pointer items-start gap-4 rounded-xl border border-stone-200 bg-white p-5 text-left transition-colors hover:border-stone-400 hover:bg-stone-50/50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-600 dark:hover:bg-slate-900"
              >
                <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${category.accent.icon}`}>
                  <ToolIcon icon={category.icon} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-stone-900 transition-colors group-hover:text-rose-700 dark:text-white dark:group-hover:text-rose-400">
                      {category.label}
                    </span>
                    <span className="font-mono text-[11px] text-stone-400">
                      {categoryCounts[category.value] ?? 0}
                    </span>
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-stone-500 dark:text-slate-400 sm:text-sm">
                    {category.description}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-stone-500 transition-colors group-hover:text-rose-700 dark:text-slate-400 dark:group-hover:text-rose-400">
                    Browse tools <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      <section
        ref={toolsRef}
        id="tools"
        className="scroll-mt-24 border-t border-stone-200 bg-white/70 dark:border-slate-800 dark:bg-slate-950/40"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-rose-600 dark:text-rose-400">
                <span className="h-px w-6 bg-rose-500/70" aria-hidden="true" />
                Full library
              </p>
              <h2 className="mt-2.5 font-serif text-3xl tracking-tight text-stone-900 dark:text-white">
                {isSearching ? 'Search results' : 'All color tools'}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-stone-500 dark:text-slate-400">
                {isSearching
                  ? <>Results for <span className="font-semibold text-stone-700 dark:text-slate-200">“{searchQuery.trim()}”</span> across the full library.</>
                  : 'Filter by category or scan the complete library. Every tool is free and runs entirely in your browser.'}
              </p>
            </div>
            <span className="text-xs text-stone-500 dark:text-slate-400">{tools.length} tools available</span>
          </div>

          <ToolGrid
            searchQuery={searchQuery}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onReset={resetFilters}
          />
        </div>
      </section>
    </div>
  )
}
