'use client'
import AccessibilityTool from '@/components/tools/AccessibilityTool'

export default function ToolPageClient() {
  return (
    <AccessibilityTool title="Contrast Matrix Generator" description="Check color contrast against WCAG accessibility standards." toolType="contrast-matrix" />
  )
}
