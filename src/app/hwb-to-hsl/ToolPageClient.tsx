'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hwbToHsl } from '@/lib/converters'

const example = 'hwb(348, 0%, 0%)'

export default function ToolPageClient() {
  return <ColorConverterTool title="HWB to HSL" description="Convert HWB colors to HSL values instantly in your browser." convertFn={hwbToHsl} exampleInput={example} colorPreview="#ff0044" />
}
