'use client'
import ColorPickerTool from '@/components/tools/ColorPickerTool'

export default function ToolPageClient() {
  return (
    <ColorPickerTool title="LAB Color Picker" description="Pick LAB color space values with an interactive picker." mode="lab" />
  )
}
