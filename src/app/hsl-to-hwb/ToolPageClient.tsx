'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hslToHwb } from '@/lib/converters'

const example = 'hsl(348, 100%, 50%)'

export default function ToolPageClient() {
  return <ColorConverterTool title="HSL to HWB" description="Convert HSL colors to HWB values instantly in your browser." convertFn={hslToHwb} exampleInput={example} colorPreview="#ff0044" />
}
