'use client'

import { useMemo } from 'react'
import ToolCard from './ToolCard'
import { ALL_CATEGORY, CATEGORY_META } from './categories'
import { tools } from '@/lib/navigation'
import type { ToolCategory } from '@/types'

export type HomeCategory = ToolCategory | 'all'

interface ToolGridProps {
  searchQuery?: string
  activeCategory: HomeCategory
  onCategoryChange: (category: HomeCategory) => void
  onReset: () => void
}

export default function ToolGrid({ searchQuery = '', activeCategory, onCategoryChange, onReset }: ToolGridProps) {
  const counts = useMemo(() => {
    const map: Record<string, number> = { all: tools.length }
    for (const tool of tools) {
      map[tool.category] = (map[tool.category] || 0) + 1
    }
    return map
  }, [])

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return tools.filter(t => {
      const matchCategory = activeCategory === 'all' || t.category === activeCategory
      const matchSearch = !query ||
        t.name.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query)
      return matchCategory && matchSearch
    })
  }, [activeCategory, searchQuery])

  const categoryOptions = [ALL_CATEGORY, ...CATEGORY_META]

  return (
    <section aria-label="Color tools catalog">
      <div className="mb-6">
        <div className="relative sm:hidden">
          <label htmlFor="tool-category" className="sr-only">Filter tools by category</label>
          <select
            id="tool-category"
            value={activeCategory}
            onChange={e => onCategoryChange(e.target.value as HomeCategory)}
            className="w-full cursor-pointer appearance-none rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 pr-10 text-sm font-semibold text-slate-700 shadow-sm transition-colors focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-400/30 dark:text-slate-200"
          >
            {categoryOptions.map(cat => (
              <option key={cat.value} value={cat.value}>
                {cat.label} ({counts[cat.value] ?? 0})
              </option>
            ))}
          </select>
          <svg className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
          </svg>
        </div>

        <div className="no-scrollbar hidden gap-2 overflow-x-auto pb-1 sm:flex sm:flex-wrap">
          {categoryOptions.map(cat => {
            const active = activeCategory === cat.value
            const meta = cat.value === 'all' ? null : cat
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => onCategoryChange(cat.value)}
                aria-pressed={active}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-slate-900 text-white shadow-soft dark:bg-white dark:text-slate-900'
                    : 'border border-[var(--border)] bg-[var(--surface)] text-slate-600 hover:border-[var(--border-strong)] hover:bg-[var(--bg-secondary)] hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {meta && <span className={`h-1.5 w-1.5 rounded-full ${meta.accent.dot} ${active ? 'ring-2 ring-white/30 dark:ring-slate-900/20' : ''}`} />}
                {cat.label}
                <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                  active
                    ? 'bg-white/15 text-white dark:bg-slate-900/10 dark:text-slate-900'
                    : 'bg-[var(--bg-secondary)] text-slate-500 dark:text-slate-400'
                }`}>
                  {counts[cat.value] ?? 0}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] px-6 py-16 text-center">
          <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--bg-secondary)] text-slate-500 dark:text-slate-400">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">No tools match your filters</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            No tools found{searchQuery ? ` for “${searchQuery}”` : ''}
            {activeCategory !== 'all' ? ' in this category' : ''}. Try a broader search or reset the filters.
          </p>
          <button
            type="button"
            onClick={onReset}
            className="mt-5 cursor-pointer rounded-xl bg-rose-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-600"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Showing <span className="font-semibold text-slate-700 dark:text-slate-200">{filtered.length}</span> of {tools.length} tools
            </p>
            {(searchQuery || activeCategory !== 'all') && (
              <button
                type="button"
                onClick={onReset}
                className="cursor-pointer text-xs font-semibold text-rose-500 transition-colors hover:text-rose-600 dark:hover:text-rose-400"
              >
                Reset filters
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(tool => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
