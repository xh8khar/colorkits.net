'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { tools } from '@/lib/navigation'
import { CATEGORY_META } from '@/components/home/categories'
import { ToolIcon } from '@/components/home/ToolCard'
import type { Tool, ToolCategory } from '@/types'

const TEAM_LINKS = [
  { label: 'Football', href: '/football-team-colors/' },
  { label: 'Cricket', href: '/cricket-team-colors/' },
  { label: 'NBA', href: '/nba-team-colors/' },
  { label: 'NFL', href: '/nfl-team-colors/' },
  { label: 'NHL', href: '/nhl-team-colors/' },
  { label: 'MLB', href: '/mlb-team-colors/' },
  { label: 'MLS', href: '/mls-team-colors/' },
  { label: 'WNBA', href: '/wnba-team-colors/' },
  { label: 'NBA G League', href: '/nba-g-league-team-colors/' },
  { label: 'UFL', href: '/ufl-team-colors/' },
  { label: 'College Football', href: '/college-football-team-colors/' },
  { label: 'College Basketball', href: '/college-basketball-team-colors/' },
  { label: "Women's College Basketball", href: '/womens-college-basketball-team-colors/' },
  { label: 'College Baseball', href: '/college-baseball-team-colors/' },
  { label: "Men's College Hockey", href: '/mens-college-hockey-team-colors/' },
  { label: "Women's College Hockey", href: '/womens-college-hockey-team-colors/' },
  { label: "Women's College Volleyball", href: '/womens-college-volleyball-team-colors/' },
]

const REFERENCE_LINKS = [
  { label: 'Company Logo Colors', href: '/company-logos/' },
  { label: 'Country Flag Colors', href: '/country-flag-colors/' },
]

interface SidebarProps {
  mobileOpen: boolean
  onMobileClose: () => void
  onMobileOpen: () => void
}

export default function Sidebar({ mobileOpen, onMobileClose, onMobileOpen }: SidebarProps) {
  const pathname = usePathname() || '/'
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const searchRef = useRef<HTMLInputElement>(null)
  const asideRef = useRef<HTMLElement>(null)

  const activeCategory = useMemo(
    () => tools.find(t => t.slug === pathname || pathname.startsWith(t.slug))?.category,
    [pathname]
  )

  const [expanded, setExpanded] = useState<Set<ToolCategory>>(() => new Set<ToolCategory>([activeCategory ?? 'converter']))

  const focusSearch = useCallback(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      onMobileOpen()
      setTimeout(() => searchRef.current?.focus(), 150)
    } else {
      searchRef.current?.focus()
    }
  }, [onMobileOpen])

  useEffect(() => {
    window.addEventListener('ck:focus-search', focusSearch)
    return () => window.removeEventListener('ck:focus-search', focusSearch)
  }, [focusSearch])

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null
      const isTyping = target && (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable)
      const isCmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k'
      if (isCmdK || (e.key === '/' && !isTyping)) {
        e.preventDefault()
        focusSearch()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [focusSearch])

  useEffect(() => {
    if (!mobileOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = setTimeout(() => searchRef.current?.focus(), 180)

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onMobileClose()
        return
      }
      if (e.key !== 'Tab' || !asideRef.current) return
      const focusable = asideRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [mobileOpen, onMobileClose])

  const toggleCategory = (cat: ToolCategory) => {
    setExpanded(prev => {
      const next = new Set(prev)
      if (next.has(cat)) next.delete(cat)
      else next.add(cat)
      return next
    })
  }

  const query = search.trim().toLowerCase()
  const searchResults: Tool[] = useMemo(
    () => (query ? tools.filter(t => t.name.toLowerCase().includes(query) || t.description.toLowerCase().includes(query)) : []),
    [query]
  )

  useEffect(() => {
    if (!query) return
    const el = document.getElementById(`sidebar-result-${activeIndex}`)
    el?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex, query])

  const openResult = useCallback((tool: Tool) => {
    setSearch('')
    onMobileClose()
    router.push(tool.slug)
  }, [router, onMobileClose])

  const onSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!searchResults.length) {
      if (e.key === 'Escape') setSearch('')
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex(i => (i + 1) % searchResults.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex(i => (i - 1 + searchResults.length) % searchResults.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      openResult(searchResults[activeIndex] ?? searchResults[0])
    } else if (e.key === 'Escape') {
      setSearch('')
    }
  }

  const isActive = (href: string) => pathname === href || pathname === href.replace(/\/$/, '')

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}

      <aside
        ref={asideRef}
        aria-label="Tools navigation"
        className={`fixed inset-y-0 left-0 z-50 flex w-[288px] shrink-0 flex-col border-r border-[var(--border)] bg-[var(--surface)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-[var(--border)] px-4">
          <Link href="/" onClick={onMobileClose} className="group flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/favicon.svg" alt="ColorKits" className="h-9 w-9 transition-transform group-hover:scale-105" />
            <span className="leading-tight">
              <span className="block text-[17px] font-bold tracking-tight text-slate-900 dark:text-white">ColorKits</span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400">Color toolkit</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={onMobileClose}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-[var(--bg-secondary)] lg:hidden"
            aria-label="Close menu"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="shrink-0 p-3">
          <div className="relative">
            <svg className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
            </svg>
            <input
              ref={searchRef}
              type="text"
              role="combobox"
              aria-expanded={query ? searchResults.length > 0 : false}
              aria-controls="sidebar-search-results"
              aria-autocomplete="list"
              aria-activedescendant={query && searchResults.length ? `sidebar-result-${activeIndex}` : undefined}
              value={search}
              onChange={e => { setSearch(e.target.value); setActiveIndex(0) }}
              onKeyDown={onSearchKeyDown}
              placeholder={`Search ${tools.length} tools…`}
              aria-label="Search tools"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] py-2.5 pl-9 pr-9 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-rose-400 focus:bg-[var(--surface)] focus:ring-4 focus:ring-rose-500/10 dark:text-white"
            />
            {search ? (
              <button
                type="button"
                onClick={() => { setSearch(''); searchRef.current?.focus() }}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-slate-400 hover:bg-[var(--bg-tertiary)] hover:text-slate-600 dark:hover:text-slate-200"
              >
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            ) : (
              <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] text-slate-400">/</kbd>
            )}
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-2.5 pb-4">
          {query ? (
            <div id="sidebar-search-results" role="listbox" aria-label="Search results">
              <p className="px-2 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                {searchResults.length} result{searchResults.length === 1 ? '' : 's'}
              </p>
              {searchResults.length === 0 ? (
                <div className="mx-2 mt-2 rounded-xl border border-dashed border-[var(--border)] px-3 py-6 text-center">
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-300">No tools found</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Try “hex”, “palette” or “contrast”.</p>
                </div>
              ) : (
                <div className="space-y-0.5">
                  {searchResults.map((tool, index) => {
                    const meta = CATEGORY_META.find(c => c.value === tool.category)
                    const highlighted = index === activeIndex
                    return (
                      <Link
                        key={tool.id}
                        id={`sidebar-result-${index}`}
                        role="option"
                        aria-selected={highlighted}
                        href={tool.slug}
                        onClick={() => { setSearch(''); onMobileClose() }}
                        onMouseEnter={() => setActiveIndex(index)}
                        className={`flex items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-sm transition-colors ${
                          highlighted
                            ? 'bg-[var(--primary-soft)] font-semibold text-rose-600 dark:text-rose-400'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${meta?.accent.dot ?? 'bg-slate-400'}`} />
                        <span className="truncate">{tool.name}</span>
                        <span className="ml-auto shrink-0 text-[10px] uppercase tracking-wider text-slate-400">
                          {highlighted ? '↵' : ''}
                        </span>
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>
          ) : (
            <>
              <div className="space-y-0.5">
                {CATEGORY_META.map(group => {
                  const groupTools = tools.filter(t => t.category === group.value)
                  const isOpen = expanded.has(group.value as ToolCategory) || activeCategory === group.value
                  return (
                    <div key={group.value}>
                      <button
                        type="button"
                        onClick={() => toggleCategory(group.value as ToolCategory)}
                        aria-expanded={isOpen}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-sm font-semibold transition-colors ${
                          activeCategory === group.value
                            ? 'bg-[var(--bg-secondary)] text-slate-900 dark:text-white'
                            : 'text-slate-700 hover:bg-[var(--bg-secondary)] dark:text-slate-300 dark:hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${group.accent.icon}`}>
                            <span className="scale-75"><ToolIcon icon={group.icon} /></span>
                          </span>
                          {group.label}
                          <span className="text-[11px] font-medium tabular-nums text-slate-400">{groupTools.length}</span>
                        </span>
                        <svg className={`h-3.5 w-3.5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {isOpen && (
                        <div className="mb-1 ml-[22px] space-y-0.5 border-l border-[var(--border)] pl-2 animate-fade-in">
                          {groupTools.map(tool => (
                            <Link
                              key={tool.id}
                              href={tool.slug}
                              onClick={onMobileClose}
                              aria-current={isActive(tool.slug) ? 'page' : undefined}
                              className={`block truncate rounded-lg px-2.5 py-1.5 text-[13px] transition-colors ${
                                isActive(tool.slug)
                                  ? 'bg-[var(--primary-soft)] font-semibold text-rose-600 dark:text-rose-400'
                                  : 'text-slate-600 hover:bg-[var(--bg-secondary)] hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                              }`}
                            >
                              {tool.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              <div className="mt-4 border-t border-[var(--border)] pt-4">
                <p className="px-2.5 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Sports, Flags &amp; Brands</p>
                <div className="grid grid-cols-2 gap-0.5 px-1">
                  {TEAM_LINKS.map(link => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={onMobileClose}
                      title={link.label}
                      aria-current={isActive(link.href) ? 'page' : undefined}
                      className={`truncate rounded-lg px-2 py-1.5 text-[12px] transition-colors ${
                        isActive(link.href)
                          ? 'bg-[var(--primary-soft)] font-semibold text-rose-600 dark:text-rose-400'
                          : 'text-slate-600 hover:bg-[var(--bg-secondary)] hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                <div className="mt-1 space-y-0.5 px-1">
                  {REFERENCE_LINKS.map(link => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={onMobileClose}
                      aria-current={isActive(link.href) || pathname.startsWith(link.href) ? 'page' : undefined}
                      className={`block rounded-lg px-2 py-1.5 text-[12px] transition-colors ${
                        isActive(link.href) || pathname.startsWith(link.href)
                          ? 'bg-[var(--primary-soft)] font-semibold text-rose-600 dark:text-rose-400'
                          : 'text-slate-600 hover:bg-[var(--bg-secondary)] hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </>
          )}
        </nav>
      </aside>
    </>
  )
}
