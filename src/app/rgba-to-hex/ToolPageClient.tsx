'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { rgbaToHex } from '@/lib/converters'

const example = 'rgba(255, 0, 68, 0.8)'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="RGBA to HEX" description="Convert RGBA color values with alpha channel to HEX codes instantly." convertFn={rgbaToHex} exampleInput={example} colorPreview="#ff0044" />
  )
}
