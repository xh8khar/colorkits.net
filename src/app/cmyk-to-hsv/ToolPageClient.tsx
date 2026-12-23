'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { cmykToHsv } from '@/lib/converters'

const example = 'cmyk(0, 100%, 73%, 0%)'

export default function ToolPageClient() {
  return <ColorConverterTool title="CMYK to HSV" description="Convert CMYK print colors to HSV values instantly in your browser." convertFn={cmykToHsv} exampleInput={example} colorPreview="#ff0044" />
}
