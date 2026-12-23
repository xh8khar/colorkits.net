'use client'
import ColorAdjusterTool from '@/components/tools/ColorAdjusterTool'

export default function ToolPageClient() {
  return (
    <ColorAdjusterTool title="Lighten Color" description="Lighten any color by a specified percentage amount." adjustmentType="lighten" />
  )
}
