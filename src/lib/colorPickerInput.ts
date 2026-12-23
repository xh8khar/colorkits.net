import {
  hexToRgb,
  hexToHsl,
  hexToHsv,
  hexToCmyk,
  hexToHwb,
  hexToLab,
  hexToLch,
  hexToOklab,
  hexToOklch,
  hexToRgba,
  hexToHsla,
  hexToRgb565,
} from './converters'

export function hexToToolInput(toolId: string | undefined, hex: string): string {
  if (!toolId) return hex.toUpperCase()
  const id = toolId.toLowerCase()
  try {
    if (id.startsWith('hex-to-')) return hex.toUpperCase()
    if (id.startsWith('rgb-to-')) return hexToRgb(hex)
    if (id.startsWith('hsl-to-')) return hexToHsl(hex)
    if (id.startsWith('hsv-to-')) return hexToHsv(hex)
    if (id.startsWith('cmyk-to-')) return hexToCmyk(hex)
    if (id.startsWith('hwb-to-')) return hexToHwb(hex)
    if (id.startsWith('lab-to-')) return hexToLab(hex)
    if (id.startsWith('lch-to-')) return hexToLch(hex)
    if (id.startsWith('oklab-to-')) return hexToOklab(hex)
    if (id.startsWith('oklch-to-')) return hexToOklch(hex)
    if (id.startsWith('rgba-to-')) return hexToRgba(hex)
    if (id.startsWith('hsla-to-')) return hexToHsla(hex)
    if (id === 'rgb565-to-hex') return hexToRgb565(hex)
  } catch {
    return hex.toUpperCase()
  }
  return hex.toUpperCase()
}
