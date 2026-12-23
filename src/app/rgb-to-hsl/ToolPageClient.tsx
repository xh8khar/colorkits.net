'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { rgbToHsl } from '@/lib/converters'

const example = 'rgb(255, 0, 68)'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="RGB to HSL" description="Convert RGB color values to HSL (Hue, Saturation, Lightness) format instantly." convertFn={rgbToHsl} exampleInput={example} colorPreview="#ff0044" />
  )
}
