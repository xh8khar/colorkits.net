'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hwbToRgb } from '@/lib/converters'

const example = 'hwb(348, 0%, 0%)'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="HWB to RGB" description="Convert HWB (Hue, Whiteness, Blackness) color values to RGB format instantly." convertFn={hwbToRgb} exampleInput={example} colorPreview="#ff0044" />
  )
}
