'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { hexToRgb565 } from '@/lib/converters'

const example = '#ff0044'

export default function ToolPageClient() {
  return <ColorConverterTool title="HEX to RGB565" description="Convert HEX colors to 16-bit RGB565 values for embedded screens." convertFn={hexToRgb565} exampleInput={example} colorPreview="#ff0044" />
}
