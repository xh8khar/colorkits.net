import { FOOTBALL_TEAMS, teamImageUrl, type TeamColor } from './teamData'
import { CRICKET_TEAMS, cricketImageUrl } from './cricketData'
import { cricketColorPageName } from './cricketSlugs'
import { COMPANY_LOGOS } from './companyData'
import {
  NBA_TEAMS,
  NFL_TEAMS,
  NHL_TEAMS,
  COLLEGE_FOOTBALL_TEAMS,
  COLLEGE_BASKETBALL_TEAMS,
  type LeagueTeamSport,
} from './leagueTeamData'

export type TeamSport = 'football' | 'cricket' | LeagueTeamSport | 'company'

export interface TeamRecord {
  id: string
  name: string
  slug: string
  logo?: string
  colors: TeamColor[]
}

export interface TeamSportRelatedTool {
  name: string
  href: string
  description: string
}

export interface TeamSportFaq {
  q: string
  a: string
}

export interface TeamSportConfig {
  id: TeamSport
  hubPath: string
  hubLabel: string
  pageName: (teamName: string) => string
  eyebrow: string
  media: 'crest' | 'logo'
  MediaLabel: string
  mediaLabel: string
  sportLabel: string
  teamNoun: string
  relatedTitle: string
  teams: TeamRecord[]
  teamPath: (team: TeamRecord) => string
  itemSingular: string
  itemPlural: string
  searchLabel: string
  browseLabel: string
  viewAllLabel: string
  relatedHeading: string
  imageUrl: (team: TeamRecord) => string
  featured: TeamRecord[]
  howToUse: string[]
  faq: TeamSportFaq[]
  relatedTools: TeamSportRelatedTool[]
}

function pickFeatured<T extends { name: string }>(teams: T[], names: string[]): T[] {
  return names
    .map(name => teams.find(team => team.name === name))
    .filter((team): team is T => Boolean(team))
}

function makeHowToUse(teamNoun: string, media: string): string[] {
  return [
    `Search for your ${teamNoun} by name, filter by first letter, or click any ${media} to load it in the picker.`,
    `Click or drag anywhere on the ${media} image to sample an exact pixel color — HEX, RGB and HSL update instantly.`,
    'Copy any value from the sampled color panel, copy the CSS variable, or click any palette card to copy its HEX code.',
    'Open its dedicated color codes page for RGB, HSL, HSV, CMYK values, CSS variables and ready-to-copy snippets.',
  ]
}

function makeFaq(sportLabel: string, collectionLabel: string, media: string, count: number): TeamSportFaq[] {
  return [
    {
      q: `How many ${sportLabel} teams are in this color database?`,
      a: `This page includes ${media === 'logo' ? 'logos' : 'crests'} and extracted color palettes for ${count.toLocaleString('en-US')} ${collectionLabel}, with a dedicated color codes page for each one.`,
    },
    {
      q: `How are the ${sportLabel} team colors extracted?`,
      a: `Each palette is sampled directly from the team ${media} image. The most dominant opaque colors are grouped and listed with their HEX and RGB values, so the colors match the artwork.`,
    },
    {
      q: `Can I pick a color from a team ${media} that is not listed in the palette?`,
      a: `Yes. Click or drag on the ${media} image in the picker above. Any pixel color can be sampled and copied as HEX, RGB or HSL, including badge details and outlines.`,
    },
    {
      q: `Are these official ${sportLabel} team brand colors?`,
      a: `The colors are extracted from the team ${media}s shown on this page. Teams and leagues sometimes use slightly different official brand guidelines, so use these as a practical reference for fan projects, design and CSS.`,
    },
  ]
}

const ALL_TEAM_HUBS: { name: string; href: string; description: string }[] = [
  { name: 'All Football Team Colors', href: '/football-team-colors/', description: 'Browse colors and crests for 4,200+ football clubs and national teams' },
  { name: 'Cricket Team Colors', href: '/cricket-team-colors/', description: 'Pick colors from logos of international and domestic cricket teams' },
  { name: 'NBA Team Colors', href: '/nba-team-colors/', description: 'Pick colors from logos of all 30 NBA teams' },
  { name: 'NFL Team Colors', href: '/nfl-team-colors/', description: 'Pick colors from logos of all 32 NFL teams' },
  { name: 'NHL Team Colors', href: '/nhl-team-colors/', description: 'Pick colors from logos of all 32 NHL teams' },
  { name: 'College Football Team Colors', href: '/college-football-team-colors/', description: 'Pick colors from FBS college football team logos' },
  { name: 'College Basketball Team Colors', href: '/college-basketball-team-colors/', description: 'Pick colors from men’s college basketball team logos' },
  { name: 'Company Logo Colors', href: '/company-logos/', description: 'Pick colors from logos of 300 major public companies' },
  { name: 'Country Flag Colors', href: '/country-flag-colors/', description: 'Pick colors from flags of 200+ countries and territories' },
  { name: 'FIFA Team Colors', href: '/fifa-team-colors/', description: 'National football team colors from around the world' },
  { name: 'Image Color Picker', href: '/image-color-picker/', description: 'Upload any image and pick colors from its pixels' },
  { name: 'Color Picker', href: '/color-picker/', description: 'Pick and fine-tune colors with a visual picker' },
]

function makeRelatedTools(currentHubPath: string): TeamSportRelatedTool[] {
  return ALL_TEAM_HUBS.filter(tool => tool.href !== currentHubPath).slice(0, 6)
}

type TeamSportConfigInput = Omit<
  TeamSportConfig,
  | 'imageUrl' | 'featured' | 'howToUse' | 'faq' | 'relatedTools' | 'teamPath'
  | 'itemSingular' | 'itemPlural' | 'searchLabel' | 'browseLabel' | 'viewAllLabel' | 'relatedHeading'
> & Partial<Pick<
  TeamSportConfig,
  'teamPath' | 'itemSingular' | 'itemPlural' | 'searchLabel' | 'browseLabel' | 'viewAllLabel' | 'relatedHeading'
>> & {
  featuredNames: string[]
  collectionLabel: string
  imageUrl?: (team: TeamRecord) => string
  howToUse?: string[]
  faq?: TeamSportFaq[]
}

function makeConfig(input: TeamSportConfigInput): TeamSportConfig {
  const {
    featuredNames,
    collectionLabel,
    howToUse,
    faq,
    teamPath,
    itemSingular,
    itemPlural,
    searchLabel,
    browseLabel,
    viewAllLabel,
    relatedHeading,
    ...config
  } = input
  return {
    ...config,
    teamPath: teamPath ?? ((team: TeamRecord) => `/${team.slug}/`),
    itemSingular: itemSingular ?? 'team',
    itemPlural: itemPlural ?? 'teams',
    searchLabel: searchLabel ?? `${config.sportLabel} teams`,
    browseLabel: browseLabel ?? `${config.sportLabel} team colors`,
    viewAllLabel: viewAllLabel ?? `View all ${config.sportLabel} teams`,
    relatedHeading: relatedHeading ?? `Related ${config.relatedTitle} Team Colors`,
    imageUrl: input.imageUrl ?? ((team: TeamRecord) => team.logo ?? ''),
    featured: pickFeatured(config.teams, featuredNames),
    howToUse: howToUse ?? makeHowToUse(config.teamNoun, config.media),
    faq: faq ?? makeFaq(config.sportLabel, collectionLabel, config.media, config.teams.length),
    relatedTools: makeRelatedTools(config.hubPath),
  }
}

export const COMPANY_TEAM_RECORDS: TeamRecord[] = COMPANY_LOGOS.map(company => ({
  id: String(company.rank),
  name: company.name,
  slug: company.slug,
  logo: company.logo,
  colors: company.colors,
}))

export const TEAM_SPORTS: Record<TeamSport, TeamSportConfig> = {
  football: makeConfig({
    id: 'football',
    hubPath: '/football-team-colors/',
    hubLabel: 'Football Team Colors',
    pageName: name => `${name} Color Codes`,
    eyebrow: 'Football Teams',
    media: 'crest',
    MediaLabel: 'Crest',
    mediaLabel: 'Football Club',
    sportLabel: 'football',
    teamNoun: 'football club',
    relatedTitle: 'Football',
    teams: FOOTBALL_TEAMS,
    imageUrl: team => teamImageUrl(team.id),
    featuredNames: ['Arsenal', 'Real Madrid', 'Barcelona', 'Manchester United', 'Bayern München', 'Liverpool', 'Chelsea', 'Juventus'],
    collectionLabel: 'football clubs, national teams and youth sides',
  }),
  cricket: makeConfig({
    id: 'cricket',
    hubPath: '/cricket-team-colors/',
    hubLabel: 'Cricket Team Colors',
    pageName: cricketColorPageName,
    eyebrow: 'Cricket Teams',
    media: 'logo',
    MediaLabel: 'Logo',
    mediaLabel: 'Cricket Team',
    sportLabel: 'cricket',
    teamNoun: 'cricket team',
    relatedTitle: 'Cricket',
    teams: CRICKET_TEAMS,
    imageUrl: team => cricketImageUrl(team.id),
    featuredNames: ['India', 'Australia', 'England', 'Pakistan', 'Mumbai Indians', 'Chennai Super Kings', 'Royal Challengers Bangalore', 'Australia Women'],
    collectionLabel: 'international and domestic cricket teams',
  }),
  nba: makeConfig({
    id: 'nba',
    hubPath: '/nba-team-colors/',
    hubLabel: 'NBA Team Colors',
    pageName: name => `${name} Color Codes`,
    eyebrow: 'NBA Teams',
    media: 'logo',
    MediaLabel: 'Logo',
    mediaLabel: 'NBA Team',
    sportLabel: 'NBA',
    teamNoun: 'NBA team',
    relatedTitle: 'NBA',
    teams: NBA_TEAMS,
    featuredNames: ['Los Angeles Lakers', 'Boston Celtics', 'Golden State Warriors', 'Chicago Bulls', 'Miami Heat', 'New York Knicks', 'Dallas Mavericks', 'Denver Nuggets'],
    collectionLabel: 'NBA teams',
  }),
  nfl: makeConfig({
    id: 'nfl',
    hubPath: '/nfl-team-colors/',
    hubLabel: 'NFL Team Colors',
    pageName: name => `${name} Color Codes`,
    eyebrow: 'NFL Teams',
    media: 'logo',
    MediaLabel: 'Logo',
    mediaLabel: 'NFL Team',
    sportLabel: 'NFL',
    teamNoun: 'NFL team',
    relatedTitle: 'NFL',
    teams: NFL_TEAMS,
    featuredNames: ['Dallas Cowboys', 'Kansas City Chiefs', 'San Francisco 49ers', 'Green Bay Packers', 'Buffalo Bills', 'Philadelphia Eagles', 'New England Patriots', 'Pittsburgh Steelers'],
    collectionLabel: 'NFL teams',
  }),
  nhl: makeConfig({
    id: 'nhl',
    hubPath: '/nhl-team-colors/',
    hubLabel: 'NHL Team Colors',
    pageName: name => `${name} Color Codes`,
    eyebrow: 'NHL Teams',
    media: 'logo',
    MediaLabel: 'Logo',
    mediaLabel: 'NHL Team',
    sportLabel: 'NHL',
    teamNoun: 'NHL team',
    relatedTitle: 'NHL',
    teams: NHL_TEAMS,
    featuredNames: ['Toronto Maple Leafs', 'Montreal Canadiens', 'Boston Bruins', 'Edmonton Oilers', 'New York Rangers', 'Chicago Blackhawks', 'Detroit Red Wings', 'Vegas Golden Knights'],
    collectionLabel: 'NHL teams',
  }),
  'college-football': makeConfig({
    id: 'college-football',
    hubPath: '/college-football-team-colors/',
    hubLabel: 'College Football Team Colors',
    pageName: name => `${name} Color Codes`,
    eyebrow: 'College Football Teams',
    media: 'logo',
    MediaLabel: 'Logo',
    mediaLabel: 'College Football Team',
    sportLabel: 'college football',
    teamNoun: 'college football team',
    relatedTitle: 'College Football',
    teams: COLLEGE_FOOTBALL_TEAMS,
    featuredNames: ['Alabama Crimson Tide', 'Ohio State Buckeyes', 'Georgia Bulldogs', 'Texas Longhorns', 'Michigan Wolverines', 'Notre Dame Fighting Irish', 'LSU Tigers', 'USC Trojans'],
    collectionLabel: 'FBS college football teams',
  }),
  'college-basketball': makeConfig({
    id: 'college-basketball',
    hubPath: '/college-basketball-team-colors/',
    hubLabel: 'College Basketball Team Colors',
    pageName: name => `${name} Color Codes`,
    eyebrow: 'College Basketball Teams',
    media: 'logo',
    MediaLabel: 'Logo',
    mediaLabel: 'College Basketball Team',
    sportLabel: 'college basketball',
    teamNoun: 'college basketball team',
    relatedTitle: 'College Basketball',
    teams: COLLEGE_BASKETBALL_TEAMS,
    featuredNames: ['Duke Blue Devils', 'Kentucky Wildcats', 'Kansas Jayhawks', 'North Carolina Tar Heels', 'UCLA Bruins', 'Gonzaga Bulldogs', 'UConn Huskies', 'Michigan State Spartans'],
    collectionLabel: 'men’s college basketball teams',
  }),
  company: makeConfig({
    id: 'company',
    hubPath: '/company-logos/',
    hubLabel: 'Company Logo Colors',
    pageName: name => `${name} Logo Colors`,
    eyebrow: 'Company Logos',
    media: 'logo',
    MediaLabel: 'Logo',
    mediaLabel: 'Company Logo',
    sportLabel: 'company',
    teamNoun: 'company',
    relatedTitle: 'Company',
    teams: COMPANY_TEAM_RECORDS,
    teamPath: team => `/company-logos/${team.slug}/`,
    itemSingular: 'company',
    itemPlural: 'companies',
    searchLabel: 'company logos',
    browseLabel: 'company logo colors',
    viewAllLabel: 'View all company logos',
    relatedHeading: 'Related Company Logo Colors',
    featuredNames: ['Apple', 'Alphabet (Google)', 'Microsoft', 'NVIDIA', 'Amazon', 'SpaceX', 'Anthropic', 'Broadcom'],
    collectionLabel: 'public companies',
    howToUse: [
      'Search 300 major public companies by name, filter by first letter, or click any logo to load it in the picker.',
      'Click or drag anywhere on the company logo image to sample an exact pixel color — HEX, RGB and HSL update instantly.',
      'Copy any value from the sampled color panel, copy the CSS variable, or click any palette card to copy its HEX code.',
      'Open the company’s dedicated logo color page for RGB, HSL, HSV, CMYK values, CSS variables and ready-to-copy snippets.',
    ],
    faq: [
      {
        q: 'How many companies are in this logo color database?',
        a: `This page includes logos and extracted color palettes for ${COMPANY_LOGOS.length} major public companies, with a dedicated logo color page for each one.`,
      },
      {
        q: 'How are the company logo colors extracted?',
        a: 'Each palette is sampled directly from the company logo image. The most dominant opaque colors are grouped and listed with their HEX and RGB values, so the colors match the artwork.',
      },
      {
        q: 'Can I pick a color from a company logo that is not listed in the palette?',
        a: 'Yes. Click or drag on the company logo in the picker above. Any pixel color can be sampled and copied as HEX, RGB or HSL, including brand marks, outlines and gradients.',
      },
      {
        q: 'Are these official company brand colors?',
        a: 'The colors are extracted from the company logos shown on this page. Companies sometimes update their brand guidelines or use different colors across products, so use these as a practical reference for design and CSS.',
      },
    ],
  }),
}

export const TEAM_SPORT_LIST: TeamSportConfig[] = Object.values(TEAM_SPORTS).filter(config => config.id !== 'company')

export function getTeamSportConfig(sport: TeamSport): TeamSportConfig {
  return TEAM_SPORTS[sport]
}

export function getTeamBySlug(config: TeamSportConfig, slug: string): TeamRecord | undefined {
  return config.teams.find(team => team.slug === slug)
}

export function getRelatedTeams(config: TeamSportConfig, slug: string, count = 8): TeamRecord[] {
  const index = config.teams.findIndex(team => team.slug === slug)
  if (index === -1) return config.teams.slice(0, count)
  const total = config.teams.length
  const related: TeamRecord[] = []
  const half = Math.floor(count / 2)
  for (let offset = -half; offset <= half && related.length < count; offset++) {
    if (offset === 0) continue
    const i = (index + offset + total) % total
    const team = config.teams[i]
    if (team && !related.includes(team) && team.slug !== slug) related.push(team)
  }
  return related
}
