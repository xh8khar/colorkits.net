import { tools } from '@/lib/navigation'
import { getToolContent } from '@/lib/tool-content'
import { TEAM_SPORTS } from '@/lib/teamSports'
import { buildTeamFaq, buildTeamColorCodes } from '@/lib/teamColors'
import { FLAG_COUNTRIES } from '@/lib/flagData'
import { buildFlagFaq, buildFlagColorCodes } from '@/lib/flagColors'
import { flagCountryPath } from '@/lib/flagSlugs'
import { blogPosts } from '@/lib/blog/posts'
import { learnPosts } from '@/lib/learn/posts'
import { SITE_URL } from '@/lib/site'

export const dynamic = 'force-static'

const CATEGORY_LABELS: Record<string, string> = {
  converter: 'Converters',
  picker: 'Color Pickers',
  palette: 'Palettes & Color Libraries',
  gradient: 'Gradients',
  accessibility: 'Accessibility',
  image: 'Image Color Tools',
  adjustment: 'Color Adjusters',
  reference: 'Reference',
  utility: 'Utilities',
}

function stripHtml(input: string): string {
  return input
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<\/(p|div|li|h[1-6]|tr)>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function pushFaq(lines: string[], faq: { q?: string; a?: string; question?: string; answer?: string }[]) {
  if (!faq.length) return
  lines.push('FAQs:')
  for (const item of faq) {
    const q = item.q ?? item.question ?? ''
    const a = item.a ?? item.answer ?? ''
    lines.push(`Q: ${q}`)
    lines.push(`A: ${a}`)
  }
  lines.push('')
}

export async function GET() {
  const lines: string[] = []
  lines.push('# ColorKits — Full LLM Corpus')
  lines.push('')
  lines.push(`URL: ${SITE_URL}/`)
  lines.push('')
  lines.push('This file contains the full textual content of ColorKits: tool guides, how-to steps, FAQs, team colors, flag colors and articles. All tools run in the browser and do not upload user data.')
  lines.push('')

  lines.push('================================================================================')
  lines.push('TOOLS')
  lines.push('================================================================================')
  lines.push('')
  for (const category of Object.keys(CATEGORY_LABELS)) {
    const group = tools.filter(tool => tool.category === category)
    if (!group.length) continue
    lines.push(`## ${CATEGORY_LABELS[category]}`)
    lines.push('')
    for (const tool of group) {
      lines.push(`### ${tool.name}`)
      lines.push(`URL: ${SITE_URL}${tool.slug}`)
      lines.push(`Category: ${CATEGORY_LABELS[category]}`)
      lines.push(`Description: ${tool.description}`)
      const content = getToolContent(tool.id)
      if (content) {
        lines.push(`About: ${content.whatIs}`)
        lines.push('How to use:')
        content.howToUse.forEach((step, index) => lines.push(`${index + 1}. ${step}`))
        pushFaq(lines, content.faq)
      } else {
        lines.push('')
      }
    }
  }

  lines.push('================================================================================')
  lines.push('TEAM COLORS')
  lines.push('================================================================================')
  lines.push('')
  for (const config of Object.values(TEAM_SPORTS)) {
    lines.push(`## ${config.hubLabel}`)
    lines.push(`Hub: ${SITE_URL}${config.hubPath}`)
    lines.push(`Coverage: ${config.teams.length.toLocaleString('en-US')} ${config.itemPlural}`)
    lines.push('')
    lines.push('Hub how-to steps:')
    config.howToUse.forEach((step, index) => lines.push(`${index + 1}. ${step}`))
    lines.push('')
    pushFaq(lines, config.faq)
    for (const team of config.teams) {
      const pageName = config.pageName(team.name)
      const codes = buildTeamColorCodes(team)
      const faq = buildTeamFaq(team, codes, config.media)
      lines.push(`### ${pageName}`)
      lines.push(`URL: ${SITE_URL}${config.teamPath(team)}`)
      lines.push(`Colors: ${team.colors.map(color => `${color.name} ${color.hex}`).join(', ')}`)
      pushFaq(lines, faq)
    }
  }

  lines.push('================================================================================')
  lines.push('COUNTRY FLAG COLORS')
  lines.push('================================================================================')
  lines.push('')
  lines.push(`Hub: ${SITE_URL}/country-flag-colors/`)
  lines.push('')
  for (const country of FLAG_COUNTRIES) {
    const codes = buildFlagColorCodes(country)
    const faq = buildFlagFaq(country, codes)
    lines.push(`### ${country.name} Flag Colors & Codes`)
    lines.push(`URL: ${SITE_URL}${flagCountryPath(country.id)}`)
    lines.push(`Colors: ${country.colors.map(color => `${color.name} ${color.hex}`).join(', ')}`)
    pushFaq(lines, faq)
  }

  lines.push('================================================================================')
  lines.push('ARTICLES & GUIDES')
  lines.push('================================================================================')
  lines.push('')
  for (const post of blogPosts) {
    lines.push(`## ${post.title}`)
    lines.push(`URL: ${SITE_URL}/blog/${post.slug}/`)
    lines.push(`Published: ${post.date}`)
    lines.push(`Description: ${post.description}`)
    lines.push('')
    lines.push(stripHtml(post.content))
    lines.push('')
  }
  for (const post of learnPosts) {
    lines.push(`## ${post.title}`)
    lines.push(`URL: ${SITE_URL}/learn/${post.slug}/`)
    lines.push(`Published: ${post.date}`)
    lines.push(`Description: ${post.description}`)
    lines.push('')
    lines.push(stripHtml(post.content))
    lines.push('')
  }

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
