import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Tool } from '@/types'
import { getCategoryMeta } from './categories'

const iconProps = {
  className: 'w-5 h-5',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  viewBox: '0 0 24 24',
}

export const toolIcons: Record<string, ReactNode> = {
  palette: (
    <svg {...iconProps}>
      <path d="M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 0-5H13a1.5 1.5 0 0 1 0-3h3a5 5 0 0 0 0-10h-4Z" />
      <circle cx="7.5" cy="10.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="10.5" cy="7" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="7.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="7.5" cy="15" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  swatch: (
    <svg {...iconProps}>
      <rect x="3" y="3" width="8" height="8" rx="2" />
      <rect x="13" y="3" width="8" height="8" rx="2" />
      <rect x="3" y="13" width="8" height="8" rx="2" />
      <path d="M17 13v8M13 17h8" />
    </svg>
  ),
  code: (
    <svg {...iconProps}>
      <path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16" />
    </svg>
  ),
  layout: (
    <svg {...iconProps}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </svg>
  ),
  eye: (
    <svg {...iconProps}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  eyedropper: (
    <svg {...iconProps}>
      <path d="m14 4 6 6M17 7l-9.5 9.5-3.5 1 1-3.5L14.5 4.5a1.8 1.8 0 0 1 2.5 0Z" />
      <path d="m6.5 14.5 3 3" />
    </svg>
  ),
  search: (
    <svg {...iconProps}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  ),
  blend: (
    <svg {...iconProps}>
      <circle cx="9" cy="12" r="5" />
      <circle cx="15" cy="12" r="5" />
    </svg>
  ),
  gradient: (
    <svg {...iconProps}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 16 16 3M8 21 21 8" />
    </svg>
  ),
  image: (
    <svg {...iconProps}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="m21 15-5-5L5 21" />
    </svg>
  ),
  adjust: (
    <svg {...iconProps}>
      <path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h6M14 18h6" />
      <circle cx="16" cy="6" r="2" />
      <circle cx="8" cy="12" r="2" />
      <circle cx="12" cy="18" r="2" />
    </svg>
  ),
  wand: (
    <svg {...iconProps}>
      <path d="m15 4 5 5L8 21l-5-5L15 4Z" />
      <path d="M6 3v3M4.5 4.5h3M19 15v4M17 17h4" />
    </svg>
  ),
  sun: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  ),
  contrast: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none" />
    </svg>
  ),
  picker: (
    <svg {...iconProps}>
      <path d="M12 3 4 7v10l8 4 8-4V7l-8-4Z" />
      <path d="m4 7 8 4 8-4M12 11v10" />
    </svg>
  ),
  thermometer: (
    <svg {...iconProps}>
      <path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0Z" />
      <path d="M12 9v6" />
    </svg>
  ),
}

export function ToolIcon({ icon }: { icon: string }) {
  return <>{toolIcons[icon] ?? toolIcons.palette}</>
}

export default function ToolCard({ tool }: { tool: Tool }) {
  const meta = getCategoryMeta(tool.category)

  return (
    <Link
      href={tool.slug}
      className="card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 hover:border-rose-300/80 dark:hover:border-rose-500/40"
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r ${meta.accent.icon.replace('bg-gradient-to-br ', '')} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
      />
      <div className="flex items-start gap-3.5">
        <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${meta.accent.icon}`}>
          <ToolIcon icon={tool.icon} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[15px] font-semibold text-slate-900 transition-colors group-hover:text-rose-600 dark:text-white dark:group-hover:text-rose-400">
            {tool.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
            {tool.description}
          </p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3 text-[11px] font-medium text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <span className={`h-1.5 w-1.5 rounded-full ${meta.accent.dot}`} />
          {meta.label}
        </span>
        <span className="inline-flex items-center gap-1 text-slate-500 transition-colors group-hover:text-rose-600 dark:text-slate-400 dark:group-hover:text-rose-400">
          Open <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
        </span>
      </div>
    </Link>
  )
}
