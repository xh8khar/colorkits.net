import type { TeamColor } from './teamData'
import { hexToRgbValues, rgbToHslValues, rgbToCmykValues, rgbToHsvValues } from './converters'

export interface TeamColorCodes {
  hex: string
  name: string
  rgb: string
  hsl: string
  hsv: string
  cmyk: string
  rgbTuple: [number, number, number]
}

interface TeamWithColors {
  id: string
  name: string
  slug: string
  colors: TeamColor[]
}

const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1))

export function buildTeamColorCodes(team: TeamWithColors): TeamColorCodes[] {
  return team.colors.map(color => {
    const [r, g, b] = hexToRgbValues(color.hex)
    const [h, s, l] = rgbToHslValues(r, g, b)
    const [hv, sv, v] = rgbToHsvValues(r, g, b)
    const [c, m, y, k] = rgbToCmykValues(r, g, b)
    return {
      hex: color.hex,
      name: color.name,
      rgb: `rgb(${r}, ${g}, ${b})`,
      hsl: `hsl(${fmt(h)}, ${fmt(s)}%, ${fmt(l)}%)`,
      hsv: `hsv(${fmt(hv)}, ${fmt(sv)}%, ${fmt(v)}%)`,
      cmyk: `cmyk(${fmt(c)}%, ${fmt(m)}%, ${fmt(y)}%, ${fmt(k)}%)`,
      rgbTuple: [r, g, b],
    }
  })
}

export function teamCssPrefix(team: TeamWithColors, namespace = 'team'): string {
  return `--${namespace}-${team.slug.replace(/-color-codes$/, '')}`
}

export function buildTeamCssVariables(team: TeamWithColors, namespace = 'team'): string {
  const prefix = teamCssPrefix(team, namespace)
  const used = new Map<string, number>()
  const lines = team.colors.map(color => {
    const base = `${prefix}-${color.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')}`
    const count = (used.get(base) ?? 0) + 1
    used.set(base, count)
    const name = count > 1 ? `${base}-${count}` : base
    return `  ${name}: ${color.hex};`
  })
  return `:root {\n${lines.join('\n')}\n}`
}

export function buildTeamFaq(team: TeamWithColors, codes: TeamColorCodes[], media = 'crest') {
  const name = team.name
  const colorList = team.colors.map(c => `${c.name} (${c.hex})`).join(', ')
  const hexList = team.colors.map(c => c.hex).join(', ')
  const rgbList = codes.map(c => `${c.hex} = ${c.rgb}`).join('; ')
  return [
    {
      q: `What are the main colors of ${name}?`,
      a: `The ${name} ${media} uses ${team.colors.length} primary colors: ${colorList}.`,
    },
    {
      q: `What are the ${name} color codes?`,
      a: `${name} color HEX codes are ${hexList}. In RGB: ${rgbList}.`,
    },
    {
      q: `Can I pick exact colors from the ${name} logo image?`,
      a: `Yes. Click or drag anywhere on the ${name} ${media} at the top of this page to sample any pixel. The picked color appears instantly as HEX, RGB and HSL so you can copy it.`,
    },
    {
      q: `How do I use ${name} colors in CSS?`,
      a: `Copy the CSS custom properties snippet on this page and use var(${teamCssPrefix(team)}-…) in your stylesheets, or paste the HEX, RGB and HSL values directly into your CSS.`,
    },
  ]
}
