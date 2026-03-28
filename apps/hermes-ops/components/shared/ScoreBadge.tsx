import { cn } from '@/lib/utils/cn'

type Variant =
  | 'vulnerability'
  | 'urgency'
  | 'confidence'
  | 'contradiction'
  | 'trust'
  | 'exposure'
  | 'fragility'

interface ScoreBadgeProps {
  label: string
  value: number
  variant?: Variant
}

// COSMIC color scale from DESIGN_TOKENS.md
// For "higher = worse" metrics (vulnerability, urgency, contradiction, exposure, fragility)
function getColorClasses(value: number): string {
  if (value >= 90) return 'bg-[#ff1a1a]/20 text-[#ff1a1a] border-[#ff1a1a]/30'
  if (value >= 75) return 'bg-[#e84040]/20 text-[#e84040] border-[#e84040]/30'
  if (value >= 60) return 'bg-[#f97316]/20 text-[#f97316] border-[#f97316]/30'
  if (value >= 40) return 'bg-[#e8a020]/20 text-[#e8a020] border-[#e8a020]/30'
  return 'bg-[#20c472]/20 text-[#20c472] border-[#20c472]/30'
}

// For "higher = better" metrics (confidence, trust)
function getInverseColorClasses(value: number): string {
  if (value >= 75) return 'bg-[#20c472]/20 text-[#20c472] border-[#20c472]/30'
  if (value >= 60) return 'bg-[#2d7ff9]/20 text-[#2d7ff9] border-[#2d7ff9]/30'
  if (value >= 40) return 'bg-[#e8a020]/20 text-[#e8a020] border-[#e8a020]/30'
  return 'bg-[#e84040]/20 text-[#e84040] border-[#e84040]/30'
}

const inverseVariants = new Set<Variant>(['confidence', 'trust'])

export function ScoreBadge({ label, value, variant }: ScoreBadgeProps) {
  const colorFn = variant && inverseVariants.has(variant) ? getInverseColorClasses : getColorClasses
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium',
        colorFn(value)
      )}
      data-variant={variant}
    >
      {label && <span className="opacity-70">{label}</span>}
      <span className="font-semibold">{value}</span>
    </span>
  )
}
