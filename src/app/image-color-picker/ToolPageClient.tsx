'use client'
import ColorPickerTool from '@/components/tools/ColorPickerTool'

export default function ToolPageClient() {
  return (
    <ColorPickerTool title="Image Color Picker" description="Pick colors from uploaded images with precision." mode="image" />
  )
}
