'use client'
import ContrastCheckerTool from '@/components/tools/ContrastCheckerTool'

export default function ToolPageClient() {
  return (
    <ContrastCheckerTool title="WCAG Contrast Checker" description="Check color contrast against WCAG accessibility standards." checkerType="wcag" />
  )
}
