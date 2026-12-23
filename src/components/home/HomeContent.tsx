'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import ToolGrid from './ToolGrid'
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
  { value: '300+', label: 'Free color tools' },
  { value: '100%', label: 'Runs in your browser' },
  { value: '0', label: 'Files uploaded to servers' },
  { value: '0', label: 'Sign-ups required' },
]

export default function HomeContent() {
  const [searchQuery, setSearchQuery] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== '/') return
      const target = e.target as HTMLElement | null
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return
      if (target?.isContentEditable) return
      e.preventDefault()
      searchRef.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const popularTools = useMemo(
    () => popularIds.map(id => tools.find(t => t.id === id)).filter(Boolean),
    []
  )

  return (
    <div className="animate-fade-in">
      <section className="bg-gradient-to-br from-rose-50 to-purple-50 dark:from-slate-900 dark:to-slate-800 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-3.5 h-3.5 rounded-full bg-rose-500" />
            <span className="w-3.5 h-3.5 rounded-full bg-amber-500" />
            <span className="w-3.5 h-3.5 rounded-full bg-emerald-500" />
            <span className="w-3.5 h-3.5 rounded-full bg-blue-500" />
            <span className="w-3.5 h-3.5 rounded-full bg-purple-500" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-4">
            Color Tools for Developers
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-8">
            Convert, pick, generate, and check colors instantly. 300+ free tools that run entirely in your browser — your data never leaves your device.
          </p>
          <div className="max-w-md mx-auto">
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search 300+ tools..."
                aria-label="Search color tools"
                className="w-full pl-10 pr-12 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              />
              <kbd className="hidden sm:block absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-600 text-xs text-slate-400">
                /
              </kbd>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {stats.map(stat => (
              <div key={stat.label} className="flex flex-col items-center gap-0.5">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-2xl font-bold text-rose-500">{stat.value}</dd>
                <dd className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {!searchQuery && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Popular Tools</h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">Hand-picked by what people use most</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {popularTools.map(tool => tool && (
              <Link
                key={tool.id}
                href={tool.slug}
                className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 hover:border-rose-300 dark:hover:border-rose-600 hover:shadow-sm transition-all"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-rose-500 dark:group-hover:text-rose-400 transition-colors truncate">
                    {tool.name}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5">
                    {tool.description}
                  </div>
                </div>
                <svg className="w-4 h-4 shrink-0 text-slate-300 dark:text-slate-600 group-hover:text-rose-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
          {searchQuery ? `Search Results` : 'Browse All Tools'}
        </h2>
        <ToolGrid searchQuery={searchQuery} />
      </section>
    </div>
  )
}
