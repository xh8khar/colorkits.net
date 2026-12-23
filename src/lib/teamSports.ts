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
  MLB_TEAMS,
  MLS_TEAMS,
  WNBA_TEAMS,
  NBA_G_LEAGUE_TEAMS,
  WOMENS_COLLEGE_BASKETBALL_TEAMS,
  COLLEGE_BASEBALL_TEAMS,
  MENS_COLLEGE_HOCKEY_TEAMS,
  WOMENS_COLLEGE_HOCKEY_TEAMS,
  WOMENS_COLLEGE_VOLLEYBALL_TEAMS,
  UFL_TEAMS,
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
    `Find your ${teamNoun} with the search box or letter filter — or just tap the ${media} you spot in the grid.`,
    `Once it's loaded in the picker, click or drag across the ${media} to grab the exact color under your cursor. HEX, RGB and HSL update as you move.`,
    `Found the shade you want? Tap any value in the palette to copy it, or grab the CSS variable snippet if you're pasting it straight into a stylesheet.`,
    `Want the full breakdown? Open the dedicated page for that ${teamNoun} — it has HSV, CMYK, copy-ready CSS and answers to the questions people ask most.`,
  ]
}

function makeFaq(sportLabel: string, collectionLabel: string, media: string, count: number): TeamSportFaq[] {
  return [
    {
      q: `How many ${sportLabel} teams are covered here?`,
      a: `We've collected ${media === 'logo' ? 'logos' : 'crests'} and color palettes for ${count.toLocaleString('en-US')} ${collectionLabel}. Every one has its own page with the full set of color codes.`,
    },
    {
      q: `Where do the ${sportLabel} colors come from?`,
      a: `They're sampled straight from the ${media} image you see on this page. We group the main opaque colors and list their HEX and RGB values, so what you copy matches the artwork rather than a guess.`,
    },
    {
      q: `Can I pick a color that isn't in the ${sportLabel} palette?`,
      a: `Of course. Click or drag anywhere on the ${media} in the picker above. You can sample any pixel — outlines, badge details, gradients — and copy it as HEX, RGB or HSL.`,
    },
    {
      q: `Are these the official ${sportLabel} colors?`,
      a: `They're taken from the ${media}s shown here, not from an official brand handbook. Teams and leagues often tweak their colors over time, so treat these as a handy reference for fan work, mockups and CSS.`,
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
  { name: 'MLB Team Colors', href: '/mlb-team-colors/', description: 'Pick colors from all 30 MLB team logos' },
  { name: 'MLS Team Colors', href: '/mls-team-colors/', description: 'Pick colors from every Major League Soccer club logo' },
  { name: 'WNBA Team Colors', href: '/wnba-team-colors/', description: 'Pick colors from WNBA team logos' },
  { name: 'NBA G League Team Colors', href: '/nba-g-league-team-colors/', description: 'Pick colors from NBA G League team logos' },
  { name: 'Women’s College Basketball Team Colors', href: '/womens-college-basketball-team-colors/', description: 'Pick colors from women’s college basketball team logos' },
  { name: 'College Baseball Team Colors', href: '/college-baseball-team-colors/', description: 'Pick colors from college baseball team logos' },
  { name: 'Men’s College Hockey Team Colors', href: '/mens-college-hockey-team-colors/', description: 'Pick colors from men’s college hockey team logos' },
  { name: 'Women’s College Hockey Team Colors', href: '/womens-college-hockey-team-colors/', description: 'Pick colors from women’s college hockey team logos' },
  { name: 'Women’s College Volleyball Team Colors', href: '/womens-college-volleyball-team-colors/', description: 'Pick colors from women’s college volleyball team logos' },
  { name: 'UFL Team Colors', href: '/ufl-team-colors/', description: 'Pick colors from United Football League team logos' },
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
    pageName: name => `${name} College Football Color Codes`,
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
    pageName: name => `${name} College Basketball Color Codes`,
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

  mlb: makeConfig({
    id: 'mlb',
    hubPath: '/mlb-team-colors/',
    hubLabel: 'MLB Team Colors',
    pageName: name => `${name} MLB Color Codes`,
    eyebrow: 'MLB Teams',
    media: 'logo',
    MediaLabel: 'Logo',
    mediaLabel: 'MLB Team',
    sportLabel: 'MLB',
    teamNoun: 'MLB team',
    relatedTitle: 'MLB',
    teams: MLB_TEAMS,
    featuredNames: ['New York Yankees', 'Los Angeles Dodgers', 'Boston Red Sox', 'Chicago Cubs', 'Atlanta Braves', 'San Francisco Giants', 'Houston Astros', 'New York Mets'],
    collectionLabel: 'MLB teams',
  }),
  mls: makeConfig({
    id: 'mls',
    hubPath: '/mls-team-colors/',
    hubLabel: 'MLS Team Colors',
    pageName: name => `${name} MLS Color Codes`,
    eyebrow: 'MLS Teams',
    media: 'logo',
    MediaLabel: 'Logo',
    mediaLabel: 'MLS Team',
    sportLabel: 'MLS',
    teamNoun: 'MLS club',
    relatedTitle: 'MLS',
    teams: MLS_TEAMS,
    featuredNames: ['Inter Miami CF', 'LAFC', 'LA Galaxy', 'Atlanta United FC', 'Seattle Sounders FC', 'Austin FC', 'New York City FC', 'Portland Timbers'],
    collectionLabel: 'Major League Soccer clubs',
  }),
  wnba: makeConfig({
    id: 'wnba',
    hubPath: '/wnba-team-colors/',
    hubLabel: 'WNBA Team Colors',
    pageName: name => `${name} WNBA Color Codes`,
    eyebrow: 'WNBA Teams',
    media: 'logo',
    MediaLabel: 'Logo',
    mediaLabel: 'WNBA Team',
    sportLabel: 'WNBA',
    teamNoun: 'WNBA team',
    relatedTitle: 'WNBA',
    teams: WNBA_TEAMS,
    featuredNames: ['Las Vegas Aces', 'New York Liberty', 'Indiana Fever', 'Chicago Sky', 'Los Angeles Sparks', 'Phoenix Mercury', 'Seattle Storm', 'Minnesota Lynx'],
    collectionLabel: 'WNBA teams',
  }),
  'nba-g-league': makeConfig({
    id: 'nba-g-league',
    hubPath: '/nba-g-league-team-colors/',
    hubLabel: 'NBA G League Team Colors',
    pageName: name => `${name} NBA G League Color Codes`,
    eyebrow: 'NBA G League Teams',
    media: 'logo',
    MediaLabel: 'Logo',
    mediaLabel: 'NBA G League Team',
    sportLabel: 'NBA G League',
    teamNoun: 'NBA G League team',
    relatedTitle: 'NBA G League',
    teams: NBA_G_LEAGUE_TEAMS,
    featuredNames: ['Rio Grande Valley Vipers', 'Sioux Falls Skyforce', 'Oklahoma City Blue', 'Maine Celtics', 'Cleveland Charge', 'Delaware Blue Coats', 'Stockton Kings', 'Windy City Bulls'],
    collectionLabel: 'NBA G League teams',
  }),
  'womens-college-basketball': makeConfig({
    id: 'womens-college-basketball',
    hubPath: '/womens-college-basketball-team-colors/',
    hubLabel: 'Women’s College Basketball Team Colors',
    pageName: name => `${name} Women’s College Basketball Color Codes`,
    eyebrow: 'Women’s College Basketball Teams',
    media: 'logo',
    MediaLabel: 'Logo',
    mediaLabel: 'Women’s College Basketball Team',
    sportLabel: 'women’s college basketball',
    teamNoun: 'women’s college basketball team',
    relatedTitle: 'Women’s College Basketball',
    teams: WOMENS_COLLEGE_BASKETBALL_TEAMS,
    featuredNames: ['UConn Huskies', 'South Carolina Gamecocks', 'LSU Tigers', 'Iowa Hawkeyes', 'USC Trojans', 'UCLA Bruins', 'Notre Dame Fighting Irish', 'Texas Longhorns'],
    collectionLabel: 'women’s college basketball teams',
  }),
  'college-baseball': makeConfig({
    id: 'college-baseball',
    hubPath: '/college-baseball-team-colors/',
    hubLabel: 'College Baseball Team Colors',
    pageName: name => `${name} College Baseball Color Codes`,
    eyebrow: 'College Baseball Teams',
    media: 'logo',
    MediaLabel: 'Logo',
    mediaLabel: 'College Baseball Team',
    sportLabel: 'college baseball',
    teamNoun: 'college baseball team',
    relatedTitle: 'College Baseball',
    teams: COLLEGE_BASEBALL_TEAMS,
    featuredNames: ['LSU Tigers', 'Florida Gators', 'Tennessee Volunteers', 'Texas Longhorns', 'Arkansas Razorbacks', 'Vanderbilt Commodores', 'Ole Miss Rebels', 'Mississippi State Bulldogs'],
    collectionLabel: 'college baseball teams',
  }),
  'mens-college-hockey': makeConfig({
    id: 'mens-college-hockey',
    hubPath: '/mens-college-hockey-team-colors/',
    hubLabel: 'Men’s College Hockey Team Colors',
    pageName: name => `${name} Men’s College Hockey Color Codes`,
    eyebrow: 'Men’s College Hockey Teams',
    media: 'logo',
    MediaLabel: 'Logo',
    mediaLabel: 'Men’s College Hockey Team',
    sportLabel: 'men’s college hockey',
    teamNoun: 'men’s college hockey team',
    relatedTitle: 'Men’s College Hockey',
    teams: MENS_COLLEGE_HOCKEY_TEAMS,
    featuredNames: ['Denver Pioneers', 'Boston College Eagles', 'Boston University Terriers', 'Minnesota Golden Gophers', 'Michigan Wolverines', 'Quinnipiac Bobcats', 'North Dakota Fighting Hawks', 'Wisconsin Badgers'],
    collectionLabel: 'men’s college hockey teams',
  }),
  'womens-college-hockey': makeConfig({
    id: 'womens-college-hockey',
    hubPath: '/womens-college-hockey-team-colors/',
    hubLabel: 'Women’s College Hockey Team Colors',
    pageName: name => `${name} Women’s College Hockey Color Codes`,
    eyebrow: 'Women’s College Hockey Teams',
    media: 'logo',
    MediaLabel: 'Logo',
    mediaLabel: 'Women’s College Hockey Team',
    sportLabel: 'women’s college hockey',
    teamNoun: 'women’s college hockey team',
    relatedTitle: 'Women’s College Hockey',
    teams: WOMENS_COLLEGE_HOCKEY_TEAMS,
    featuredNames: ['Wisconsin Badgers', 'Ohio State Buckeyes', 'Minnesota Golden Gophers', 'Clarkson Golden Knights', 'Colgate Raiders', 'Northeastern Huskies', 'Minnesota Duluth Bulldogs', 'Cornell Big Red'],
    collectionLabel: 'women’s college hockey teams',
  }),
  'womens-college-volleyball': makeConfig({
    id: 'womens-college-volleyball',
    hubPath: '/womens-college-volleyball-team-colors/',
    hubLabel: 'Women’s College Volleyball Team Colors',
    pageName: name => `${name} Women’s College Volleyball Color Codes`,
    eyebrow: 'Women’s College Volleyball Teams',
    media: 'logo',
    MediaLabel: 'Logo',
    mediaLabel: 'Women’s College Volleyball Team',
    sportLabel: 'women’s college volleyball',
    teamNoun: 'women’s college volleyball team',
    relatedTitle: 'Women’s College Volleyball',
    teams: WOMENS_COLLEGE_VOLLEYBALL_TEAMS,
    featuredNames: ['Nebraska Cornhuskers', 'Wisconsin Badgers', 'Texas Longhorns', 'Stanford Cardinal', 'Penn State Nittany Lions', 'Kentucky Wildcats', 'Louisville Cardinals', 'Pittsburgh Panthers'],
    collectionLabel: 'women’s college volleyball teams',
  }),
  ufl: makeConfig({
    id: 'ufl',
    hubPath: '/ufl-team-colors/',
    hubLabel: 'UFL Team Colors',
    pageName: name => `${name} UFL Color Codes`,
    eyebrow: 'UFL Teams',
    media: 'logo',
    MediaLabel: 'Logo',
    mediaLabel: 'UFL Team',
    sportLabel: 'UFL',
    teamNoun: 'UFL team',
    relatedTitle: 'UFL',
    teams: UFL_TEAMS,
    featuredNames: ['Birmingham Stallions', 'Columbus Aviators', 'Dallas Renegades', 'DC DEFENDERS', 'Houston Gamblers', 'Louisville Kings', 'Orlando Storm', 'St. Louis Battlehawks'],
    collectionLabel: 'UFL teams',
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
    teamPath: team => `/${team.slug}-company-color-codes/`,
    itemSingular: 'company',
    itemPlural: 'companies',
    searchLabel: 'company logos',
    browseLabel: 'company logo colors',
    viewAllLabel: 'View all company logos',
    relatedHeading: 'Related Company Logo Colors',
    featuredNames: ['Apple', 'Alphabet (Google)', 'Microsoft', 'NVIDIA', 'Amazon', 'SpaceX', 'Anthropic', 'Broadcom'],
    collectionLabel: 'public companies',
    howToUse: [
      'Look up a company by name, narrow things down with the letter filter, or just click a logo in the grid to load it in the picker.',
      'With the logo loaded, click or drag anywhere on it to sample the exact pixel color. HEX, RGB and HSL change as you move.',
      'Copy a value from the sample panel, snag the CSS variable, or tap any swatch card to copy its HEX code.',
      'Each company also has its own page with RGB, HSL, HSV, CMYK, CSS snippets and a short FAQ.',
    ],
    faq: [
      {
        q: 'How many companies are in this logo color database?',
        a: `There are ${COMPANY_LOGOS.length} major public companies here, each with its own logo, extracted palette and dedicated color page.`,
      },
      {
        q: 'How are the company logo colors extracted?',
        a: 'We sample each palette directly from the logo image. The dominant opaque colors are grouped together with their HEX and RGB values, so the swatches line up with the artwork you see.',
      },
      {
        q: 'Can I pick a color from a company logo that is not listed in the palette?',
        a: 'Yep. Click or drag on the logo in the picker above. Any pixel works — brand marks, outlines, gradients — and you can copy it as HEX, RGB or HSL right away.',
      },
      {
        q: 'Are these official company brand colors?',
        a: 'They come from the logo images shown here rather than a formal brand guide. Companies change their identities from time to time, so use these as a practical reference for design and CSS.',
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
