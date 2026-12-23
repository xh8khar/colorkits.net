'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hexToRgb } from '@/lib/converters'

const example = '#ff0044'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="HEX to RGB" description="Convert HEX color codes to RGB values instantly." convertFn={hexToRgb} exampleInput={example} colorPreview="#ff0044" />
  )
}
