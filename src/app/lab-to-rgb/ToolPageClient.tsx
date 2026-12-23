'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { labToRgb } from '@/lib/converters'

const example = 'lab(50%, 70, 30)'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="LAB to RGB" description="Convert CIELAB (L*a*b*) color space values to RGB format instantly." convertFn={labToRgb} exampleInput={example} colorPreview="#ff0044" />
  )
}
