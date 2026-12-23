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
  const count = team.colors.length
  return [
    {
      q: `What colors does the ${name} ${media} use?`,
      a: `The short version: ${colorList}. Those are the ${count} main color${count === 1 ? '' : 's'} we pulled from the ${media} artwork.`,
    },
    {
      q: `What are the ${name} color codes?`,
      a: `In HEX: ${hexList}. If you need RGB: ${rgbList}. HSL, HSV and CMYK are listed on this page too.`,
    },
    {
      q: `Can I pick a color that isn't in the ${name} palette?`,
      a: `Absolutely. Click or drag anywhere on the ${media} at the top of this page to sample any pixel — outlines and gradients included. The color shows up right away as HEX, RGB and HSL.`,
    },
    {
      q: `How do I use the ${name} colors in CSS?`,
      a: `Grab the :root custom property block above and use var(${teamCssPrefix(team)}-…) in your stylesheet. If you only need one shade, the HEX, RGB and HSL values are all click-to-copy.`,
    },
    {
      q: `Are these the official ${name} brand colors?`,
      a: `They're sampled from the ${media} image on this page, not from an official brand manual. Teams and companies do update their palettes, so use them as a solid working reference and double-check anything mission-critical.`,
    },
  ]
}
