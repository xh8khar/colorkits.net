import type { MetadataRoute } from 'next'
import { tools } from '@/lib/navigation'
import { FLAG_COUNTRIES } from '@/lib/flagData'
import { flagCountryPath } from '@/lib/flagSlugs'
import { FOOTBALL_TEAMS } from '@/lib/teamData'
import { CRICKET_TEAMS } from '@/lib/cricketData'
import { ALL_LEAGUE_TEAMS } from '@/lib/leagueTeamData'
import { COMPANY_LOGOS } from '@/lib/companyData'
import { blogPosts } from '@/lib/blog/posts'
import { learnPosts } from '@/lib/learn/posts'

export const dynamic = 'force-static'

const STATIC_LASTMOD = new Date('2026-12-24')

import { SITE_URL as BASE_URL } from '@/lib/site'

const staticPages = [
  { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
  { path: '/about', priority: 0.5, changeFrequency: 'monthly' as const },
  { path: '/contact', priority: 0.4, changeFrequency: 'monthly' as const },
  { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' as const },
  { path: '/terms', priority: 0.3, changeFrequency: 'yearly' as const },
  { path: '/cookies', priority: 0.3, changeFrequency: 'yearly' as const },
  { path: '/disclaimer', priority: 0.3, changeFrequency: 'yearly' as const },
  { path: '/blog', priority: 0.7, changeFrequency: 'weekly' as const },
  { path: '/learn', priority: 0.7, changeFrequency: 'weekly' as const },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticPages.map(p => ({
      url: `${BASE_URL}${p.path}/`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...tools.map(t => ({
      url: `${BASE_URL}${t.slug.replace(/\/+$/, '')}/`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...FLAG_COUNTRIES.map(c => ({
      url: `${BASE_URL}${flagCountryPath(c.id)}`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...FOOTBALL_TEAMS.map(t => ({
      url: `${BASE_URL}/${t.slug}/`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...CRICKET_TEAMS.map(t => ({
      url: `${BASE_URL}/${t.slug}/`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...ALL_LEAGUE_TEAMS.map(t => ({
      url: `${BASE_URL}/${t.slug}/`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...COMPANY_LOGOS.map(c => ({
      url: `${BASE_URL}/${c.slug}-company-color-codes/`,
      lastModified: STATIC_LASTMOD,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...blogPosts.map(post => ({
      url: `${BASE_URL}/blog/${post.slug}/`,
      lastModified: new Date(post.date),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...learnPosts.map(post => ({
      url: `${BASE_URL}/learn/${post.slug}/`,
      lastModified: new Date(post.date),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
