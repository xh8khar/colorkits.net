'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { rgbToCmyk } from '@/lib/converters'

const example = 'rgb(255, 0, 68)'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="RGB to CMYK" description="Convert RGB color values to CMYK for print preparation." convertFn={rgbToCmyk} exampleInput={example} colorPreview="#ff0044" />
  )
}
