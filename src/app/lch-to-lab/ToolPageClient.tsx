'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { lchToLab } from '@/lib/converters'

const example = 'lch(50%, 76, 23)'

export default function ToolPageClient() {
  return <ColorConverterTool title="LCH to LAB" description="Convert LCH colors to CIELAB coordinates in your browser." convertFn={lchToLab} exampleInput={example} colorPreview="#ff0044" />
}
