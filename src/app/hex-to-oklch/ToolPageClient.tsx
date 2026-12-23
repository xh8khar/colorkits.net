'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hexToOklch } from '@/lib/converters'

const example = '#ff0044'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="HEX to OKLCH" description="Convert HEX color codes to OKLCH (Lightness, Chroma, Hue) values instantly." convertFn={hexToOklch} exampleInput={example} colorPreview="#ff0044" />
  )
}
