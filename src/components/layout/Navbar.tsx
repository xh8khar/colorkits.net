'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import ThemeToggle from './ThemeToggle'
import { tools } from '@/lib/navigation'
import type { ToolCategory } from '@/types'

const CATEGORY_LABEL: Record<ToolCategory, string> = {
  converter: 'Converters',
  picker: 'Pickers',
  palette: 'Palettes',
  gradient: 'Gradients',
  accessibility: 'Accessibility',
  image: 'Image Tools',
  adjustment: 'Adjustments',
  reference: 'References',
  generator: 'Generators',
  utility: 'Utilities',
}

const PAGE_LABELS: Record<string, string> = {
  blog: 'Blog',
  learn: 'Learn',
  about: 'About',
  contact: 'Contact',
  privacy: 'Privacy Policy',
  terms: 'Terms of Service',
  cookies: 'Cookie Policy',
  disclaimer: 'Disclaimer',
}

function useClickOutside(onOutside: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onOutside()
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [onOutside])
  return ref
}

function ToolsDropdown() {
  const [open, setOpen] = useState(false)
  const ref = useClickOutside(() => setOpen(false))

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="More tools"
        className="inline-flex cursor-pointer items-center gap-1 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-[var(--bg-secondary)] hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
      >
        More Tools
        <svg className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="animate-fade-in absolute right-0 top-full z-50 mt-2 w-60 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-lift">
          <a
            href="https://www.jsonkits.net"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-700 transition-colors hover:bg-[var(--bg-secondary)] dark:text-slate-200"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-indigo-500 text-white">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3-3 3 3m0 6l-3 3-3-3M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z" />
              </svg>
            </span>
            <span>
              <span className="block whitespace-nowrap font-semibold">JSON Formatter</span>
              <span className="block text-xs text-slate-500 dark:text-slate-400">JSONKits — sibling tool</span>
            </span>
          </a>
        </div>
      )}
    </div>
  )
}

const SITE_URL = 'https://www.colorkits.net'
const SITE_TITLE = 'ColorKits - 300+ Free Online Color Tools for Developers'

const socialLinks = [
  {
    name: 'X (Twitter)',
    href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(SITE_URL)}&text=${encodeURIComponent(SITE_TITLE)}`,
    svg: <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />,
  },
  {
    name: 'LinkedIn',
    href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(SITE_URL)}`,
    svg: <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />,
  },
  {
    name: 'Facebook',
    href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(SITE_URL)}`,
    svg: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
  {
    name: 'Reddit',
    href: `https://reddit.com/submit?url=${encodeURIComponent(SITE_URL)}&title=${encodeURIComponent(SITE_TITLE)}`,
    svg: <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm-2.02-4.68c.56.28 1.2.42 2.02.42a3.9 3.9 0 0 0 2.02-.42c.2-.1.26-.32.06-.48a.35.35 0 0 0-.48-.04c-.52.26-1.04.34-1.6.34-.56 0-1.08-.08-1.6-.34a.35.35 0 0 0-.48.04c-.2.16-.14.38.06.48zm.72-3.78c-.48 0-.86-.4-.86-.88 0-.5.38-.9.86-.9.5 0 .88.4.88.9 0 .48-.38.88-.88.88zm2.6 0c-.48 0-.86-.4-.86-.88 0-.5.38-.9.86-.9.5 0 .88.4.88.9 0 .48-.38.88-.88.88zm.7 1.36c-.16.52-.76 1.2-2.02 1.2s-1.86-.68-2.02-1.2a.3.3 0 0 1 .1-.34c.14-.1.3-.08.38.06.06.12.28.56 1.54.56s1.48-.44 1.54-.56c.08-.14.24-.16.38-.06.14.08.18.22.1.34z" />,
  },
  {
    name: 'WhatsApp',
    href: `https://wa.me/?text=${encodeURIComponent(SITE_TITLE + ' ' + SITE_URL)}`,
    svg: <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />,
  },
]

function SocialShare() {
  const [open, setOpen] = useState(false)
  const ref = useClickOutside(() => setOpen(false))

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Share site"
        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-slate-500 transition-all hover:border-[var(--border-strong)] hover:text-rose-500 hover:shadow-soft dark:text-slate-400 dark:hover:text-rose-400"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
        </svg>
      </button>
      {open && (
        <div className="animate-fade-in absolute right-0 top-full z-50 mt-2 w-52 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-lift">
          <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">Share on</div>
          {socialLinks.map(link => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm text-slate-600 transition-colors hover:bg-[var(--bg-secondary)] hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              <svg className="h-4 w-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                {link.svg}
              </svg>
              {link.name}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

function Breadcrumbs() {
  const pathname = usePathname() || '/'
  const slug = pathname.replace(/^\/+|\/+$/g, '')

  const crumbs = useMemo(() => {
    if (!slug) return []
    const tool = tools.find(t => t.slug === `/${slug}/`)
    if (tool) {
      return [
        { label: CATEGORY_LABEL[tool.category], href: '/#tools' },
        { label: tool.name, href: tool.slug },
      ]
    }
    const root = slug.split('/')[0]
    if (PAGE_LABELS[root]) {
      const label = PAGE_LABELS[root]
      if (root === 'blog' && slug !== 'blog') return [{ label: 'Blog', href: '/blog/' }, { label: 'Article', href: pathname }]
      if (root === 'learn' && slug !== 'learn') return [{ label: 'Learn', href: '/learn/' }, { label: 'Guide', href: pathname }]
      return [{ label, href: pathname }]
    }
    return []
  }, [slug, pathname])

  if (!crumbs.length) return null

  return (
    <nav aria-label="Breadcrumb" className="hidden min-w-0 items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 md:flex">
      <Link href="/" className="shrink-0 rounded-md px-1.5 py-1 transition-colors hover:text-rose-500">Home</Link>
      {crumbs.map((crumb, i) => (
        <span key={`${crumb.label}-${i}`} className="flex min-w-0 items-center gap-1.5">
          <svg className="h-3 w-3 shrink-0 text-slate-300 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          {i === crumbs.length - 1 ? (
            <span className="truncate font-medium text-slate-700 dark:text-slate-200">{crumb.label}</span>
          ) : (
            <Link href={crumb.href} className="truncate rounded-md px-1 py-1 transition-colors hover:text-rose-500">{crumb.label}</Link>
          )}
        </span>
      ))}
    </nav>
  )
}

export default function Navbar({ onMenuClick }: { onMenuClick: () => void }) {
  const pathname = usePathname()
  const isHome = pathname === '/' || pathname === ''

  function focusSearch() {
    window.dispatchEvent(new CustomEvent('ck:focus-search'))
  }

  return (
    <nav className="glass sticky top-0 z-30 border-b border-[var(--border)]">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-[var(--bg-secondary)] lg:hidden"
            aria-label="Toggle tools menu"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <Link href="/" className="flex shrink-0 items-center gap-2 lg:hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/favicon.svg" alt="ColorKits" className="h-8 w-8" />
            <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white">ColorKits</span>
          </Link>

          {!isHome && <Breadcrumbs />}
        </div>

        <div className="flex items-center gap-1 sm:gap-1.5">
          <div className="hidden items-center gap-0.5 lg:flex">
            <Link href="/blog/" className="rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-[var(--bg-secondary)] hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">Blog</Link>
            <Link href="/learn/" className="rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-[var(--bg-secondary)] hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">Learn</Link>
            <Link href="/about/" className="rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-[var(--bg-secondary)] hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">About</Link>
            <Link href="/contact/" className="rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-[var(--bg-secondary)] hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">Contact</Link>
            <ToolsDropdown />
          </div>

          <button
            type="button"
            onClick={focusSearch}
            className="group hidden cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-slate-500 transition-all hover:border-[var(--border-strong)] hover:shadow-soft lg:inline-flex"
            aria-label="Search tools (press / or Command K)"
          >
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="hidden lg:inline">Search tools</span>
            <kbd className="ml-1 hidden rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400 lg:inline">/</kbd>
          </button>

          <SocialShare />
          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}
