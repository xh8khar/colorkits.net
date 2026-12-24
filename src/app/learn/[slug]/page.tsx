import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { learnPosts } from '@/lib/learn/posts'
import { SITE_URL } from '@/lib/site'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return learnPosts.map(post => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = learnPosts.find(p => p.slug === slug)
  if (!post) return {}
  return {
    alternates: { canonical: `/learn/${post.slug}/` },
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    openGraph: {
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }],
      siteName: 'ColorKits',
      locale: 'en_US',
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      url: `${SITE_URL}/learn/${post.slug}/`,
    },
    twitter: {
      card: 'summary_large_image',
      images: ['/og-image.png'],
      title: post.title,
      description: post.description,
    },
  }
}

export default async function LearnPostPage({ params }: Props) {
  const { slug } = await params
  const post = learnPosts.find(p => p.slug === slug)
  if (!post) notFound()

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      inLanguage: 'en-US',
      mainEntityOfPage: `${SITE_URL}/learn/${post.slug}/`,
      author: { '@type': 'Organization', name: 'ColorKits', url: `${SITE_URL}/` },
      publisher: {
        '@type': 'Organization',
        name: 'ColorKits',
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/og-image.png` },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Learn', item: `${SITE_URL}/learn/` },
        { '@type': 'ListItem', position: 3, name: post.title, item: `${SITE_URL}/learn/${post.slug}/` },
      ],
    },
  ]

  return (
    <>
    <div className="animate-fade-in">
      <header className="hero-mesh border-b border-[var(--border)]">
        <div className="mx-auto max-w-4xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8">
          <Link href="/learn/" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Learn
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1">
              <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
            </span>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1">{post.readTime}</span>
          </div>
          <h1 className="heading-display mt-5 text-3xl font-extrabold leading-[1.1] text-slate-900 dark:text-white sm:text-4xl lg:text-[2.75rem]">{post.title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">{post.description}</p>
        </div>
      </header>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div
          className="prose prose-slate dark:prose-invert max-w-none prose-code:text-sm prose-pre:bg-slate-900 prose-pre:text-slate-100"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <div className="mt-14 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <h2 className="heading-display text-lg font-bold text-slate-900 dark:text-white">Related tools</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {post.relatedTools.map(tool => (
              <Link
                key={tool.href}
                href={tool.href}
                className="rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-rose-300 hover:text-rose-600 dark:text-slate-300 dark:hover:border-rose-500/40 dark:hover:text-rose-400"
              >
                {tool.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/learn/"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-[var(--border-strong)] dark:text-slate-200"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            View all learn articles
          </Link>
        </div>
      </article>
    </div>
    {jsonLd.map((block, i) => (
      <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }} />
    ))}
    </>
  )
}
