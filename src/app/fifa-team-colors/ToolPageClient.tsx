'use client'
import NationalTeamExplorer from '@/components/tools/NationalTeamExplorer'
import { NATIONAL_TEAMS } from '@/lib/nationalTeamData'

const total = NATIONAL_TEAMS.length

export default function ToolPageClient() {
  return (
    <NationalTeamExplorer
      title="FIFA Team Colors"
      description={`Browse logos and color codes for ${total} national football teams from around the world — senior, women’s and youth sides. Pick colors from any country’s crest, copy HEX, RGB and HSL values, and open a dedicated color codes page for every team.`}
    />
  )
}
