'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hexToHsv } from '@/lib/converters'

const example = '#ff0044'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="HEX to HSV" description="Convert HEX color codes to HSV (Hue, Saturation, Value) values instantly." convertFn={hexToHsv} exampleInput={example} colorPreview="#ff0044" />
  )
}
