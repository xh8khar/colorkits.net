'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hexToHwb } from '@/lib/converters'

const example = '#ff0044'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="HEX to HWB" description="Convert HEX color codes to HWB (Hue, Whiteness, Blackness) values instantly." convertFn={hexToHwb} exampleInput={example} colorPreview="#ff0044" />
  )
}
