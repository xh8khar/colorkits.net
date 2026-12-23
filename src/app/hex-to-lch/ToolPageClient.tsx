'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hexToLch } from '@/lib/converters'

const example = '#ff0044'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="HEX to LCH" description="Convert HEX color codes to LCH (Lightness, Chroma, Hue) values instantly." convertFn={hexToLch} exampleInput={example} colorPreview="#ff0044" />
  )
}
