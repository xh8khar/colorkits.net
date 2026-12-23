'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { labToLch } from '@/lib/converters'

const example = 'lab(50%, 70, 30)'

export default function ToolPageClient() {
  return <ColorConverterTool title="LAB to LCH" description="Convert CIELAB colors to LCH polar values in your browser." convertFn={labToLch} exampleInput={example} colorPreview="#ff0044" />
}
