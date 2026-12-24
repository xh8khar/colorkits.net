'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { getToolContent } from '@/lib/tool-content'
import { SITE_URL } from '@/lib/site'

interface FAQItem {
  q: string
  a: string
}

interface RelatedTool {
  name: string
  href: string
  description: string
}

interface ToolContentProps {
  title: string
  description: string
  about?: string
  howToUse: string[]
  faq: FAQItem[]
  relatedTools?: RelatedTool[]
  children: React.ReactNode
}

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return parts.filter(Boolean).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-slate-800 dark:text-slate-100">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] px-1.5 py-0.5 font-mono text-[0.85em] text-rose-600 dark:text-rose-400"
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    return part
  })
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-600 dark:text-rose-400">
        <span className="h-px w-6 bg-rose-500/70" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="heading-display mt-2.5 text-2xl font-bold text-slate-900 dark:text-white sm:text-[1.7rem]">{title}</h2>
    </div>
  )
}

function FAQAccordion({ items }: { items: FAQItem[] }) {
  return (
    <div className="space-y-2.5">
      {items.map((item, i) => (
        <details
          key={i}
          open={i === 0}
          className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors open:border-rose-200 dark:open:border-rose-500/30"
        >
          <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold text-slate-800 dark:text-slate-100 [&::-webkit-details-marker]:hidden">
            <span>{item.q}</span>
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-slate-500 dark:text-slate-400 transition-all group-open:rotate-180 group-open:border-rose-500 group-open:bg-rose-500 group-open:text-white">
              <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
            </span>
          </summary>
          <div className="border-t border-[var(--border)] px-4 py-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {renderInline(item.a)}
          </div>
        </details>
      ))}
    </div>
  )
}

export default function ToolContent({
  title,
  description,
  about,
  howToUse,
  faq,
  relatedTools,
  children,
}: ToolContentProps) {
  const pathname = usePathname()
  const slug = (pathname || '').replace(/^\/+|\/+$/g, '')
  const rich = useMemo(() => (slug ? getToolContent(slug) : null), [slug])
  const aboutText = about || rich?.whatIs || description

  const jsonLd = useMemo(() => {
    const blocks: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: title,
        description,
        url: `${SITE_URL}/${slug}/`,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: title, item: `${SITE_URL}/${slug}/` },
        ],
      },
    ]
    if (faq.length > 0) {
      blocks.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map(item => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      })
    }
    return blocks
  }, [title, description, slug, faq])

  return (
    <>
      {children}

      {jsonLd.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}

      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="border-t border-[var(--border)] pt-14">

          {/* About */}
          <section className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <SectionHeading eyebrow="Overview" title={`About ${title}`} />
            </div>
            <div className="space-y-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 lg:col-span-8">
              {aboutText.split('\n\n').map((paragraph, i) => (
                <p key={i}>{renderInline(paragraph)}</p>
              ))}
            </div>
          </section>

          {/* How to use */}
          <section className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <SectionHeading eyebrow="Step by step" title={`How to use ${title}`} />
            </div>
            <ol className="space-y-3 lg:col-span-8">
              {howToUse.map((step, i) => (
                <li
                  key={i}
                  className="flex items-start gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-fuchsia-500 text-xs font-bold text-white shadow-sm shadow-rose-500/25">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {renderInline(step)}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          {/* FAQ */}
          <section className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                Quick answers to the questions people ask most about {title}.
              </p>
            </div>
            <div className="lg:col-span-8">
              <FAQAccordion items={faq} />
            </div>
          </section>

          {/* Related */}
          {relatedTools && relatedTools.length > 0 && (
            <section className="mt-14">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <SectionHeading eyebrow="Keep exploring" title="Related tools" />
                <Link href="/#tools" className="text-xs font-semibold text-rose-500 transition-colors hover:text-rose-600 dark:hover:text-rose-400">
                  Browse all tools →
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {relatedTools.map(tool => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="card-hover group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                  >
                    <h3 className="font-semibold text-slate-900 transition-colors group-hover:text-rose-600 dark:text-white dark:group-hover:text-rose-400">
                      {tool.name}
                    </h3>
                    {tool.description && (
                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">
                        {tool.description}
                      </p>
                    )}
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-slate-500 transition-colors group-hover:text-rose-600 dark:text-slate-400 dark:group-hover:text-rose-400">
                      Open tool <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  )
}
