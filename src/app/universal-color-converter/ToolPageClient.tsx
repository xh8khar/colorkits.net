'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { cssColorConverter } from '@/lib/converters'

const example = '#ff0044'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="Universal Color Converter" description="Convert colors between HEX, RGB, HSL, HSV, CMYK, LAB, LCH, OKLab, OKLCH, and HWB formats." convertFn={cssColorConverter} exampleInput={example} colorPreview="#ff0044" />
  )
}
