'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { oklabToRgb } from '@/lib/converters'

const example = 'oklab(0.5, 0.3, 0.1)'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="OKLab to RGB" description="Convert OKLab color space values to RGB format instantly." convertFn={oklabToRgb} exampleInput={example} colorPreview="#ff0044" />
  )
}
