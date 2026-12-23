import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import TeamColorPage from '@/components/tools/TeamColorPage'
import { FOOTBALL_TEAMS } from '@/lib/teamData'
import { getFootballTeamBySlug, getRelatedTeams } from '@/lib/teamSlugs'
import { CRICKET_TEAMS } from '@/lib/cricketData'
import { getCricketTeamBySlug, getRelatedCricketTeams, cricketColorPageName } from '@/lib/cricketSlugs'
import { buildTeamColorCodes, buildTeamFaq } from '@/lib/teamColors'
import { SITE_URL } from '@/lib/site'

export const dynamicParams = false

export function generateStaticParams() {
  return [
    ...FOOTBALL_TEAMS.map(t => ({ team: t.slug })),
    ...CRICKET_TEAMS.map(t => ({ team: t.slug })),
  ]
}

interface TeamRouteProps {
  params: Promise<{ team: string }>
}

export async function generateMetadata({ params }: TeamRouteProps): Promise<Metadata> {
  const { team: slug } = await params
  const footballTeam = getFootballTeamBySlug(slug)
  const cricketTeam = footballTeam ? undefined : getCricketTeamBySlug(slug)
  const team = footballTeam ?? cricketTeam
  if (!team) return {}
  const isCricket = Boolean(cricketTeam)
  const media = isCricket ? 'logo' : 'crest'
  const hexList = team.colors.map(c => c.hex).join(', ')
  const pageName = isCricket ? cricketColorPageName(team.name) : `${team.name} Color Codes`
  const title = `${pageName} — HEX, RGB, HSL, CMYK`
  const description = `${pageName}: ${hexList}. HEX, RGB, HSL, CMYK and HSV values from the ${team.name} ${media}, logo color picker, and CSS variables.`
  const metaTitle = `${pageName} — HEX, RGB, HSL | ColorKits`
  const url = `${SITE_URL}/${team.slug}/`
  const lower = team.name.toLowerCase()
  return {
    title,
    description,
    alternates: { canonical: `/${team.slug}/` },
    keywords: [`${lower} colors`, `${lower} color codes`, `${lower} cricket color codes`, `${lower} hex`, `${lower} rgb`, isCricket ? 'cricket team colors' : 'football team colors', 'team color codes'],
    openGraph: {
      title: metaTitle,
      description,
      url,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description,
    },
  }
}

export default async function Page({ params }: TeamRouteProps) {
  const { team: slug } = await params
  const footballTeam = getFootballTeamBySlug(slug)
  const cricketTeam = footballTeam ? undefined : getCricketTeamBySlug(slug)
  const team = footballTeam ?? cricketTeam
  if (!team) notFound()

  const isCricket = Boolean(cricketTeam)
  const media = isCricket ? 'logo' : 'crest'
  const hubPath = isCricket ? '/cricket-team-colors/' : '/football-team-colors/'
  const hubLabel = isCricket ? 'Cricket Team Colors' : 'Football Team Colors'
  const related = isCricket ? getRelatedCricketTeams(team.slug) : getRelatedTeams(team.slug)
  const codes = buildTeamColorCodes(team)
  const faq = buildTeamFaq(team, codes, media)
  const pageName = isCricket ? cricketColorPageName(team.name) : `${team.name} Color Codes`
  const url = `${SITE_URL}/${team.slug}/`
  const title = `${pageName} — HEX, RGB, HSL, CMYK`
  const description = `${pageName}: ${team.colors.map(c => c.hex).join(', ')}. HEX, RGB, HSL, CMYK and HSV values from the ${team.name} ${media}, logo color picker, and CSS variables.`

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
        { '@type': 'ListItem', position: 2, name: hubLabel, item: `${SITE_URL}${hubPath}` },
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
      <TeamColorPage team={team} related={related} sport={isCricket ? 'cricket' : 'football'} />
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
