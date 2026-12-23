'use client'
import ColorConverterTool from '@/components/tools/ColorConverterTool'
import { rgb565ToHex } from '@/lib/converters'

const example = '0xF808'

export default function ToolPageClient() {
  return <ColorConverterTool title="RGB565 to HEX" description="Convert 16-bit RGB565 values back to HEX colors instantly." convertFn={rgb565ToHex} exampleInput={example} colorPreview="#ff0042" />
}
