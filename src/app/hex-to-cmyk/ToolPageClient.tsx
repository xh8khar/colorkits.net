'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hexToCmyk } from '@/lib/converters'

const example = '#ff0044'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="HEX to CMYK" description="Convert HEX color codes to CMYK values for print preparation." convertFn={hexToCmyk} exampleInput={example} colorPreview="#ff0044" />
  )
}
