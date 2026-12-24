import Link from 'next/link'
import { navItems } from '@/lib/navigation'
import CookieSettingsButton from '@/components/ui/CookieSettingsButton'

const swatches = ['#f43f5e', '#fb923c', '#facc15', '#34d399', '#38bdf8', '#8b5cf6']

export default function Footer() {
  const toolColumns = navItems.filter(item => item.children)

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="h-1 w-full bg-gradient-to-r from-rose-500 via-fuchsia-500 to-violet-500" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-6">
          <div className="col-span-2">
            <Link href="/" className="group inline-flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/favicon.svg" alt="ColorKits" className="h-9 w-9 transition-transform group-hover:scale-105" />
              <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">ColorKits</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Fast, free &amp; privacy-friendly color tools for designers and developers. Everything runs in your browser — nothing is uploaded.
            </p>
            <div className="mt-5 flex items-center gap-1.5" aria-hidden="true">
              {swatches.map(color => (
                <span key={color} className="h-2.5 w-6 rounded-full" style={{ backgroundColor: color }} />
              ))}
            </div>
            <Link
              href="/contact/"
              className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-500 dark:bg-white dark:text-slate-900 dark:hover:bg-rose-500 dark:hover:text-white"
            >
              Get in touch
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {toolColumns.slice(0, 2).map(col => (
            <div key={col.label}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-900 dark:text-white">{col.label}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-500 dark:text-slate-400">
                {col.children!.slice(0, 5).map(child => (
                  <li key={child.href}>
                    <Link href={child.href} className="transition-colors hover:text-rose-500 dark:hover:text-rose-400">{child.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-900 dark:text-white">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-500 dark:text-slate-400">
              <li><Link href="/learn/" className="transition-colors hover:text-rose-500 dark:hover:text-rose-400">Learn</Link></li>
              <li><Link href="/blog/" className="transition-colors hover:text-rose-500 dark:hover:text-rose-400">Blog</Link></li>
              <li><Link href="/about/" className="transition-colors hover:text-rose-500 dark:hover:text-rose-400">About</Link></li>
              <li><Link href="/contact/" className="transition-colors hover:text-rose-500 dark:hover:text-rose-400">Contact</Link></li>
              <li><Link href="/llms.txt" className="transition-colors hover:text-rose-500 dark:hover:text-rose-400">llms.txt</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-900 dark:text-white">Legal</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-500 dark:text-slate-400">
              <li><Link href="/privacy/" className="transition-colors hover:text-rose-500 dark:hover:text-rose-400">Privacy Policy</Link></li>
              <li><Link href="/terms/" className="transition-colors hover:text-rose-500 dark:hover:text-rose-400">Terms of Service</Link></li>
              <li><Link href="/cookies/" className="transition-colors hover:text-rose-500 dark:hover:text-rose-400">Cookie Policy</Link></li>
              <li><Link href="/disclaimer/" className="transition-colors hover:text-rose-500 dark:hover:text-rose-400">Disclaimer</Link></li>
              <li><CookieSettingsButton /></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--border)] pt-6 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} ColorKits. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
            All processing happens locally in your browser
          </p>
        </div>
      </div>
    </footer>
  )
}
