'use client'

import { useMemo, useState } from 'react'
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
        <strong key={i} className="font-semibold text-slate-800 dark:text-slate-200">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[0.85em] font-mono text-rose-600 dark:text-rose-400"
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    return part
  })
}

function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="space-y-2">
      {items.map((item, i) => {
        const isOpen = openIndex === i
        return (
          <div key={i} className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
            <button
              className="w-full flex items-center justify-between px-4 py-3 text-left text-sm font-medium text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
            >
              <span>{item.q}</span>
              <svg
                className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {isOpen && (
              <div className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-700 leading-relaxed">
                {renderInline(item.a)}
              </div>
            )}
          </div>
        )
      })}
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <hr className="my-12 border-slate-200 dark:border-slate-700" />

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">About {title}</h2>
        <div className="space-y-3 text-slate-600 dark:text-slate-400 leading-relaxed">
          {aboutText.split('\n\n').map((paragraph, i) => (
            <p key={i}>{renderInline(paragraph)}</p>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">How to Use {title}</h2>
        <ol className="space-y-3">
          {howToUse.map((step, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-400">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-rose-500 text-white text-xs font-bold shrink-0 mt-0.5">
                {i + 1}
              </span>
              <span className="leading-relaxed pt-0.5">{renderInline(step)}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Frequently Asked Questions</h2>
        <FAQAccordion items={faq} />
      </section>

      {relatedTools && relatedTools.length > 0 && (
        <section className="pb-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Related Tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedTools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="block p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-rose-300 dark:hover:border-rose-600 hover:shadow-sm transition-all group"
              >
                <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-rose-500 transition-colors">
                  {tool.name}
                </h3>
                {tool.description && (
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {tool.description}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}
      </div>
    </>
  )
}
