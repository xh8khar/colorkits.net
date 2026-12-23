import { CRICKET_TEAMS, type CricketTeam } from './cricketData'

export function cricketColorPageName(name: string): string {
  return /cricket/i.test(name) ? `${name} Color Codes` : `${name} Cricket Color Codes`
}

export function getCricketTeamBySlug(slug: string): CricketTeam | undefined {
  return CRICKET_TEAMS.find(t => t.slug === slug)
}

/** Neighbouring cricket teams (alphabetical) for internal linking between team pages. */
export function getRelatedCricketTeams(slug: string, count = 8): CricketTeam[] {
  const index = CRICKET_TEAMS.findIndex(t => t.slug === slug)
  if (index === -1) return CRICKET_TEAMS.slice(0, count)
  const total = CRICKET_TEAMS.length
  const related: CricketTeam[] = []
  const half = Math.floor(count / 2)
  for (let offset = -half; offset <= half && related.length < count; offset++) {
    if (offset === 0) continue
    const i = (index + offset + total) % total
    const team = CRICKET_TEAMS[i]
    if (team && !related.includes(team) && team.slug !== slug) related.push(team)
  }
  return related
}
