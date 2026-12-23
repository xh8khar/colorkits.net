'use client'
import ColorPickerTool from '@/components/tools/ColorPickerTool'

export default function ToolPageClient() {
  return (
    <ColorPickerTool title="RGBA Color Picker" description="Pick RGBA colors with alpha channel support." mode="rgba" />
  )
}
