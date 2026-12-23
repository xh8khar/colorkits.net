import { tools } from '@/lib/navigation'
import { TEAM_SPORTS } from '@/lib/teamSports'
import { FLAG_COUNTRIES } from '@/lib/flagData'
import { NATIONAL_TEAMS } from '@/lib/nationalTeamData'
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

export async function GET() {
  const lines: string[] = []
  lines.push('# ColorKits — Free Online Color Tools for Developers')
  lines.push('')
  lines.push('> Fast, free and privacy-friendly color tools. Everything runs in your browser — nothing is uploaded to any server.')
  lines.push('')
  lines.push(`Site: ${SITE_URL}/`)
  lines.push('Content language: en-US')
  lines.push('License: Free to use; tools run client-side with no sign-up.')
  lines.push('')
  lines.push('## Preferred LLM Resources')
  lines.push(`- [llms.txt](${SITE_URL}/llms.txt): concise index of tools, reference sections and content.`)
  lines.push(`- [llms-full.txt](${SITE_URL}/llms-full.txt): full text corpus with tool guides, FAQs, team colors, flag colors and articles.`)
  lines.push(`- [Sitemap](${SITE_URL}/sitemap.xml): complete URL list for all pages.`)
  lines.push('')
  lines.push('## Key Pages')
  lines.push(`- [Home](${SITE_URL}/) — searchable directory of all ${tools.length} color tools.`)
  lines.push(`- [About](${SITE_URL}/about/) — what ColorKits is and how privacy works.`)
  lines.push(`- [Contact](${SITE_URL}/contact/) — contact information.`)
  lines.push(`- [Privacy Policy](${SITE_URL}/privacy/)`)
  lines.push(`- [Terms of Service](${SITE_URL}/terms/)`)
  lines.push('')

  const categories = Object.keys(CATEGORY_LABELS)
  for (const category of categories) {
    const group = tools.filter(tool => tool.category === category)
    if (!group.length) continue
    lines.push(`## ${CATEGORY_LABELS[category]}`)
    for (const tool of group) {
      lines.push(`- [${tool.name}](${SITE_URL}${tool.slug}) — ${tool.description}`)
    }
    lines.push('')
  }

  lines.push('## Team, Flags & More')
  lines.push('Interactive color references with local logo/flag images, extracted palettes, pixel pickers, HEX/RGB/HSL/HSV/CMYK values, CSS variables and FAQ sections.')
  lines.push('')
  for (const config of Object.values(TEAM_SPORTS)) {
    lines.push(`- [${config.hubLabel}](${SITE_URL}${config.hubPath}) — ${config.teams.length.toLocaleString('en-US')} ${config.itemPlural}. Detail URL pattern: ${SITE_URL}${config.teamPath(config.teams[0]).replace(/[^/]+$/, '{team-slug}/')}`)
  }
  lines.push(`- [Country Flag Colors](${SITE_URL}/country-flag-colors/) — ${FLAG_COUNTRIES.length} country and territory flags with color codes.`)
  lines.push(`- [FIFA Team Colors](${SITE_URL}/fifa-team-colors/) — ${NATIONAL_TEAMS.length} national football teams.`)
  lines.push('')
  lines.push('## FAQ Coverage')
  lines.push('Every tool page, team page, company page and country flag page includes an on-page FAQ and FAQPage structured data. The complete question-and-answer text is available in llms-full.txt.')
  lines.push('')
  lines.push('## Articles & Guides')
  lines.push('### Blog')
  for (const post of blogPosts) lines.push(`- [${post.title}](${SITE_URL}/blog/${post.slug}/) — ${post.description}`)
  lines.push('')
  lines.push('### Learn')
  for (const post of learnPosts) lines.push(`- [${post.title}](${SITE_URL}/learn/${post.slug}/) — ${post.description}`)
  lines.push('')
  lines.push('## About ColorKits')
  lines.push('ColorKits provides free browser-based color tools for developers, designers and creators: color converters, pickers, palette generators, gradient generators, accessibility checkers, image color tools and team/flag/brand color references. No data leaves the browser.')
  lines.push('')
  lines.push('## Related Projects')
  lines.push('- [JSONKits](https://www.jsonkits.net/) — free online JSON tools for developers.')
  lines.push('')

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
