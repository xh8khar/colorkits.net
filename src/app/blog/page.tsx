import type { Metadata } from 'next'
import Link from 'next/link'
import { blogPosts } from '@/lib/blog/posts'

export const metadata: Metadata = {
  alternates: { canonical: '/blog/' },
  title: 'Blog — Color Tools, Tutorials, and Guides',
  description: 'Explore tutorials, guides, and articles about color theory, color conversion, accessibility, and web design. Learn how to use color effectively in your projects.',
  keywords: 'color blog, color tutorial, color guide, color how to, color tips, color theory blog, color design blog, web color tutorials',
  openGraph: {
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
    type: 'website',
    siteName: 'ColorKits',
    locale: 'en_US',
    url: 'https://www.colorkits.net/blog/',
    title: 'ColorKits Blog — Color Tutorials and Developer Guides',
    description: 'Learn color theory, HEX/RGB/HSL conversion, WCAG accessibility, and more with our free tutorials and guides.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'ColorKits Blog — Color Tutorials and Developer Guides | ColorKits',
    description: 'Learn color theory, HEX/RGB/HSL conversion, WCAG accessibility, and more with our free tutorials and guides.',
  },
}

export default function BlogPage() {
  return (
    <div className="animate-fade-in">
      <section className="hero-mesh border-b border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-rose-600 shadow-soft dark:text-rose-400">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            ColorKits Journal
          </p>
          <h1 className="heading-display mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            The <span className="text-gradient">ColorKits</span> Blog
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            Tutorials, guides, and articles about color theory, conversion, accessibility, and design tools.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map(post => (
            <article key={post.slug} className="card-hover group flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="mb-3 flex items-center gap-2.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
                <span className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-600" />
                <span>{post.readTime}</span>
              </div>
              <Link href={`/blog/${post.slug}`} className="block">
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
              <Link href={`/blog/${post.slug}`} className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-rose-600 transition-colors hover:text-rose-700 dark:text-rose-400">
                Read article <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
