'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hexToLab } from '@/lib/converters'

const example = '#ff0044'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="HEX to LAB" description="Convert HEX color codes to CIELAB (L*a*b*) color space values instantly." convertFn={hexToLab} exampleInput={example} colorPreview="#ff0044" />
  )
}
