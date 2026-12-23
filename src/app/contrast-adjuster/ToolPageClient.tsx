'use client'
import ColorAdjusterTool from '@/components/tools/ColorAdjusterTool'

export default function ToolPageClient() {
  return (
    <ColorAdjusterTool title="Contrast Adjuster" description="Check color contrast against WCAG accessibility standards." adjustmentType="contrast" />
  )
}
