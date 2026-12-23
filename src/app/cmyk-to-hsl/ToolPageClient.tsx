'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { cmykToHsl } from '@/lib/converters'

const example = 'cmyk(0, 100%, 73%, 0%)'

export default function ToolPageClient() {
  return <ColorConverterTool title="CMYK to HSL" description="Convert CMYK print colors to HSL values instantly in your browser." convertFn={cmykToHsl} exampleInput={example} colorPreview="#ff0044" />
}
