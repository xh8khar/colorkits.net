'use client'
import ColorAdjusterTool from '@/components/tools/ColorAdjusterTool'

export default function ToolPageClient() {
  return (
    <ColorAdjusterTool title="Darken Color" description="Darken any color by a specified percentage amount." adjustmentType="darken" />
  )
}
