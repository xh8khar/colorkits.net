'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hwbToHex } from '@/lib/converters'

const example = 'hwb(348, 0%, 0%)'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="HWB to HEX" description="Convert HWB (Hue, Whiteness, Blackness) color values to HEX codes instantly." convertFn={hwbToHex} exampleInput={example} colorPreview="#ff0044" />
  )
}
