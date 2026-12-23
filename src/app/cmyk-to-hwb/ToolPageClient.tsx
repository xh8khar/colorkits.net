'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { cmykToHwb } from '@/lib/converters'

const example = 'cmyk(0, 100%, 73%, 0%)'

export default function ToolPageClient() {
  return <ColorConverterTool title="CMYK to HWB" description="Convert CMYK print colors to HWB values instantly in your browser." convertFn={cmykToHwb} exampleInput={example} colorPreview="#ff0044" />
}
