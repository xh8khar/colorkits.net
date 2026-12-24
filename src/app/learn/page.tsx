import type { Metadata } from 'next'
import Link from 'next/link'
import { learnPosts } from '@/lib/learn/posts'

export const metadata: Metadata = {
  alternates: { canonical: '/learn/' },
  title: 'Learn Color Theory — Free Online Color Tutorials',
  description: 'Master color theory with our comprehensive collection of tutorials and guides. Learn color models, accessibility, harmony, and best practices for design and development.',
  keywords: 'learn color theory, color tutorial, color guide, color for beginners, color design, color theory basics, color tips and tricks, color best practices',
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/learn/',
    title: 'Learn Color Theory — Free Online Color Tutorials and Guides',
    description: 'Master color theory from beginner to advanced with our free tutorials, guides, and articles.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Learn Color Theory — Free Online Color Tutorials and Guides | ColorKits',
    description: 'Master color theory from beginner to advanced with our free tutorials, guides, and articles.',
  },
}

export default function LearnPage() {
  return (
    <div className="animate-fade-in">
      <section className="hero-mesh border-b border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-rose-600 shadow-soft dark:text-rose-400">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            Color Academy
          </p>
          <h1 className="heading-display mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Learn <span className="text-gradient">color theory</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            Comprehensive tutorials and guides to master color theory from the ground up.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {learnPosts.map(post => (
            <article key={post.slug} className="card-hover group flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="mb-3 flex items-center gap-2.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
                <span className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-600" />
                <span>{post.readTime}</span>
              </div>
              <Link href={`/learn/${post.slug}`} className="block">
                <h2 className="heading-display text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-rose-600 dark:text-white dark:group-hover:text-rose-400">
                  {post.title}
                </h2>
              </Link>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{post.description}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {post.relatedTools.slice(0, 3).map(tool => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[11px] font-medium text-slate-600 transition-colors hover:border-rose-300 hover:text-rose-600 dark:text-slate-300 dark:hover:border-rose-500/40 dark:hover:text-rose-400"
                  >
                    {tool.name}
                  </Link>
                ))}
              </div>
              <Link href={`/learn/${post.slug}`} className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-rose-600 transition-colors hover:text-rose-700 dark:text-rose-400">
                Read guide <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
