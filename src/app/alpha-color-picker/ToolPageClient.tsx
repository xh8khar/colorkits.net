'use client'
import ColorPickerTool from '@/components/tools/ColorPickerTool'

export default function ToolPageClient() {
  return (
    <ColorPickerTool title="Alpha Color Picker" description="Pick colors with alpha channel and transparency controls." mode="alpha" showAlpha={true} />
  )
}
