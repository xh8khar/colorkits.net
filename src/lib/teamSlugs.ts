import { FOOTBALL_TEAMS, type FootballTeam } from './teamData'

export function teamColorPath(slug: string): string {
  return `/${slug}/`
}

export function getFootballTeam(id: string): FootballTeam | undefined {
  return FOOTBALL_TEAMS.find(t => t.id === id)
}

export function getFootballTeamBySlug(slug: string): FootballTeam | undefined {
  const found = FOOTBALL_TEAMS.find(t => t.slug === slug)
  return found
}

/** Neighbouring teams (alphabetical) for internal linking between team pages. */
export function getRelatedTeams(slug: string, count = 8): FootballTeam[] {
  const index = FOOTBALL_TEAMS.findIndex(t => t.slug === slug)
  if (index === -1) return FOOTBALL_TEAMS.slice(0, count)
  const total = FOOTBALL_TEAMS.length
  const related: FootballTeam[] = []
  const half = Math.floor(count / 2)
  for (let offset = -half; offset <= half && related.length < count; offset++) {
    if (offset === 0) continue
    const i = (index + offset + total) % total
    const team = FOOTBALL_TEAMS[i]
    if (team && !related.includes(team) && team.slug !== slug) related.push(team)
  }
  return related
}
