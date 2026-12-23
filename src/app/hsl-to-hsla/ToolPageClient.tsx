'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hslToHsla } from '@/lib/converters'

const example = 'hsl(348, 100%, 50%)'

export default function ToolPageClient() {
  return <ColorConverterTool title="HSL to HSLA" description="Convert HSL colors to HSLA with alpha transparency instantly." convertFn={hslToHsla} exampleInput={example} colorPreview="#ff0044" />
}
