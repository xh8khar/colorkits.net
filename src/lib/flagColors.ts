import type { FlagCountry } from './flagData'
import { hexToRgbValues, rgbToHslValues, rgbToCmykValues, rgbToHsvValues } from './converters'

export interface FlagColorCodes {
  hex: string
  name: string
  rgb: string
  hsl: string
  hsv: string
  cmyk: string
  rgbTuple: [number, number, number]
}

const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1))

export function buildFlagColorCodes(country: FlagCountry): FlagColorCodes[] {
  return country.colors.map(color => {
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

function varName(countryId: string, colorName: string, used: Map<string, number>): string {
  const base = `--flag-${countryId.replace(/_/g, '-')}-${colorName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}`
  const count = (used.get(base) ?? 0) + 1
  used.set(base, count)
  return count > 1 ? `${base}-${count}` : base
}

export function buildFlagCssVariables(country: FlagCountry): string {
  const used = new Map<string, number>()
  const lines = country.colors.map(
    color => `  ${varName(country.id, color.name, used)}: ${color.hex};`
  )
  return `:root {\n${lines.join('\n')}\n}`
}

export function buildFlagFaq(country: FlagCountry, codes: FlagColorCodes[]) {
  const name = country.name
  const colorList = country.colors.map(c => `${c.name} (${c.hex})`).join(', ')
  const hexList = country.colors.map(c => c.hex).join(', ')
  const rgbList = codes.map(c => `${c.hex} = ${c.rgb}`).join('; ')
  const count = country.colors.length
  return [
    {
      q: `What colors are on the ${name} flag?`,
      a: `The ${name} flag uses ${count} main color${count === 1 ? '' : 's'}: ${colorList}. We sampled those from the flag image on this page.`,
    },
    {
      q: `What are the ${name} flag color codes?`,
      a: `HEX: ${hexList}. RGB: ${rgbList}. You'll find HSL, HSV and CMYK values listed further up too.`,
    },
    {
      q: `Can I sample a color straight from the ${name} flag image?`,
      a: `Yes — click or drag anywhere on the flag at the top of the page. Any pixel is fair game, and the picked color appears right away as HEX, RGB and HSL so you can copy it.`,
    },
    {
      q: `How do I use the ${name} flag colors in CSS?`,
      a: `Copy the :root custom properties block above and reference them like var(--flag-${country.id.replace(/_/g, '-')}-…) in your stylesheets. For a one-off, the HEX, RGB and HSL values are click-to-copy as well.`,
    },
  ]
}
