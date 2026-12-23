'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hwbToCmyk } from '@/lib/converters'

const example = 'hwb(348, 0%, 0%)'

export default function ToolPageClient() {
  return <ColorConverterTool title="HWB to CMYK" description="Convert HWB colors to CMYK print values instantly in your browser." convertFn={hwbToCmyk} exampleInput={example} colorPreview="#ff0044" />
}
