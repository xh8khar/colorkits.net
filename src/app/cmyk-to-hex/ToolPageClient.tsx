'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { cmykToHex } from '@/lib/converters'

const example = 'cmyk(0, 100%, 73%, 0%)'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="CMYK to HEX" description="Convert CMYK color values to HEX codes for web development." convertFn={cmykToHex} exampleInput={example} colorPreview="#ff0044" />
  )
}
