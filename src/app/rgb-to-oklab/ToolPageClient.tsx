'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { rgbToOklab } from '@/lib/converters'

const example = 'rgb(255, 0, 68)'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="RGB to OKLab" description="Convert RGB color values to OKLab color space instantly." convertFn={rgbToOklab} exampleInput={example} colorPreview="#ff0044" />
  )
}
