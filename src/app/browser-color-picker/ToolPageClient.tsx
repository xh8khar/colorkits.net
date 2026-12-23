'use client'
import ColorPickerTool from '@/components/tools/ColorPickerTool'

export default function ToolPageClient() {
  return (
    <ColorPickerTool title="Browser Color Picker" description="Pick colors from web pages in your browser." mode="browser" />
  )
}
