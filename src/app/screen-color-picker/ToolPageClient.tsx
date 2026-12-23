'use client'
import ColorPickerTool from '@/components/tools/ColorPickerTool'

export default function ToolPageClient() {
  return (
    <ColorPickerTool title="Screen Color Picker" description="Pick colors from anywhere on your screen." mode="rgb" />
  )
}
