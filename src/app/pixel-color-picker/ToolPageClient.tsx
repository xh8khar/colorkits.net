'use client'
import ColorPickerTool from '@/components/tools/ColorPickerTool'

export default function ToolPageClient() {
  return (
    <ColorPickerTool title="Pixel Color Picker" description="Pick individual pixel colors from images with precision zoom." mode="pixel" />
  )
}
