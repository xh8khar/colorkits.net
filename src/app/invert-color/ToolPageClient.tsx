'use client'
import ColorAdjusterTool from '@/components/tools/ColorAdjusterTool'

export default function ToolPageClient() {
  return (
    <ColorAdjusterTool title="Invert Color" description="Invert any color to its opposite on the color wheel." adjustmentType="invert" />
  )
}
