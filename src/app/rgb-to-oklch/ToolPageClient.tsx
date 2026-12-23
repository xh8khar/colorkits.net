'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { rgbToOklch } from '@/lib/converters'

const example = 'rgb(255, 0, 68)'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="RGB to OKLCH" description="Convert RGB color values to OKLCH (Lightness, Chroma, Hue) format instantly." convertFn={rgbToOklch} exampleInput={example} colorPreview="#ff0044" />
  )
}
