'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { cssColorConverter } from '@/lib/converters'

const example = '#ff0044'

export default function ToolPageClient() {
  return (
    <ColorConverterTool title="SCSS Color Converter" description="Convert colors to and from SCSS variable and function syntax." convertFn={cssColorConverter} exampleInput={example} colorPreview="#ff0044" />
  )
}
