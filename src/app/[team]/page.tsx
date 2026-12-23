import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import TeamColorPage from '@/components/tools/TeamColorPage'
import { TEAM_SPORT_LIST, getTeamSportConfig, getRelatedTeams, type TeamRecord, type TeamSportConfig } from '@/lib/teamSports'
import { buildTeamColorCodes, buildTeamFaq } from '@/lib/teamColors'
import { SITE_URL } from '@/lib/site'

export const dynamicParams = false

const ALL_CONFIGS: TeamSportConfig[] = [...TEAM_SPORT_LIST, getTeamSportConfig('company')]

const routeKeyFor = (config: TeamSportConfig, team: TeamRecord) =>
  config.teamPath(team).replace(/^\/+|\/+$/g, '')

const NAME_COUNTS = new Map<string, number>()
for (const config of ALL_CONFIGS) {
  for (const team of config.teams) {
    const key = `${config.id}:${team.name}`
    NAME_COUNTS.set(key, (NAME_COUNTS.get(key) ?? 0) + 1)
  }
}

function uniquePageName(config: TeamSportConfig, team: TeamRecord) {
  const base = config.pageName(team.name)
  return (NAME_COUNTS.get(`${config.id}:${team.name}`) ?? 0) > 1 ? `${base} (${team.id})` : base
}

const TEAM_ROUTES = new Map<string, { config: TeamSportConfig; team: TeamRecord }>()
for (const config of ALL_CONFIGS) {
  for (const team of config.teams) {
    TEAM_ROUTES.set(routeKeyFor(config, team), { config, team })
  }
}

export function generateStaticParams() {
  return [...TEAM_ROUTES.keys()].map(team => ({ team }))
}

interface TeamRouteProps {
  params: Promise<{ team: string }>
}

export async function generateMetadata({ params }: TeamRouteProps): Promise<Metadata> {
  const { team: slug } = await params
  const route = TEAM_ROUTES.get(slug)
  if (!route) return {}
  const { config, team } = route
  const hexList = team.colors.map(c => c.hex).join(', ')
  const pageName = uniquePageName(config, team)
  const title = `${pageName} — HEX, RGB, HSL, CMYK`
  const description = `${pageName}: ${hexList}. HEX, RGB, HSL, CMYK and HSV values from the ${team.name} ${config.media}, logo color picker, and CSS variables.`
  const metaTitle = `${pageName} — HEX, RGB, HSL | ColorKits`
  const path = config.teamPath(team)
  const url = `${SITE_URL}${path}`
  const lower = team.name.toLowerCase()
  const image = config.imageUrl(team)
  const ogImages = image
    ? [{ url: image, alt: `${team.name} ${config.media}` }]
    : [{ url: '/og-image.png', width: 1200, height: 630, alt: 'ColorKits — Free Online Color Tools' }]
  const twitterImages = image ? [image] : ['/og-image.png']
  return {
    title,
    description,
    alternates: { canonical: path },
    keywords: [`${lower} colors`, `${lower} color codes`, `${lower} ${config.sportLabel} color codes`, `${lower} hex`, `${lower} rgb`, `${config.sportLabel.toLowerCase()} team colors`, 'team color codes'],
    openGraph: {
      images: ogImages,
      siteName: 'ColorKits',
      locale: 'en_US',
      title: metaTitle,
      description,
      url,
      type: 'article',
    },
    twitter: {
      images: twitterImages,
      card: 'summary_large_image',
      title: metaTitle,
      description,
    },
  }
}

export default async function Page({ params }: TeamRouteProps) {
  const { team: slug } = await params
  const route = TEAM_ROUTES.get(slug)
  if (!route) notFound()
  const { config, team } = route
  const related = getRelatedTeams(config, team.slug)
  const codes = buildTeamColorCodes(team)
  const faq = buildTeamFaq(team, codes, config.media)
  const pageName = uniquePageName(config, team)
  const url = `${SITE_URL}${config.teamPath(team)}`
  const title = `${pageName} — HEX, RGB, HSL, CMYK`
  const description = `${pageName}: ${team.colors.map(c => c.hex).join(', ')}. HEX, RGB, HSL, CMYK and HSV values from the ${team.name} ${config.media}, logo color picker, and CSS variables.`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      description,
      url,
      about: { '@type': 'SportsTeam', name: team.name },
      isPartOf: { '@type': 'WebSite', name: 'ColorKits', url: `${SITE_URL}/` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: config.hubLabel, item: `${SITE_URL}${config.hubPath}` },
        { '@type': 'ListItem', position: 3, name: pageName, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map(item => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ]

  return (
    <>
      <TeamColorPage team={team} related={related} sport={config.id} pageName={pageName} />
      {jsonLd.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
    </>
  )
}
