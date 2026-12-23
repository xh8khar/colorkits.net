import type { Metadata } from 'next'
import Link from 'next/link'
import { blogPosts } from '@/lib/blog/posts'
import { SITE_URL } from '@/lib/site'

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">ColorKits Blog</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Tutorials, guides, and articles about color theory, conversion, accessibility, and design tools.
        </p>
      </div>
      <div className="grid gap-8">
        {blogPosts.map(post => (
          <article key={post.slug} className="border border-slate-200 dark:border-slate-700 rounded-xl p-6 hover:border-rose-300 dark:hover:border-rose-700 transition-colors">
            <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400 mb-3">
              <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
              <span>&middot;</span>
              <span>{post.readTime}</span>
            </div>
            <Link href={`/blog/${post.slug}`} className="block">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2 hover:text-rose-600 dark:hover:text-rose-400 transition-colors">
                {post.title}
              </h2>
            </Link>
            <p className="text-slate-600 dark:text-slate-400 mb-4">{post.description}</p>
            <div className="flex flex-wrap gap-2">
              {post.relatedTools.slice(0, 3).map(tool => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="text-xs px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                >
                  {tool.name}
                </Link>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
