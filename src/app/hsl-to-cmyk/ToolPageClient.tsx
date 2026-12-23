'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hslToCmyk } from '@/lib/converters'

const example = 'hsl(348, 100%, 50%)'

export default function ToolPageClient() {
  return <ColorConverterTool title="HSL to CMYK" description="Convert HSL colors to CMYK print values instantly in your browser." convertFn={hslToCmyk} exampleInput={example} colorPreview="#ff0044" />
}
