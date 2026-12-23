'use client'
import ColorPickerTool from '@/components/tools/ColorPickerTool'

export default function ToolPageClient() {
  return (
    <ColorPickerTool title="HSV Color Picker" description="Pick HSV colors with an interactive color picker." mode="hsv" />
  )
}
