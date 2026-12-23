'use client'
import ColorAdjusterTool from '@/components/tools/ColorAdjusterTool'

export default function ToolPageClient() {
  return (
    <ColorAdjusterTool title="Color Mixer" description="Mix colors together to create new custom shades." adjustmentType="mixer" />
  )
}
