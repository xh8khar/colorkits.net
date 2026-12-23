'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { oklchToRgb } from '@/lib/converters'

const example = 'oklch(0.5, 0.3, 23)'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="OKLCH to RGB" description="Convert OKLCH (Lightness, Chroma, Hue) color values to RGB format instantly." convertFn={oklchToRgb} exampleInput={example} colorPreview="#ff0044" />
  )
}
