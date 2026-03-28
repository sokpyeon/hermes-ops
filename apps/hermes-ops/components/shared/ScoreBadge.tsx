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

// Tactical Brutalism score color scale
function getColorClasses(value: number): string {
  if (value >= 90) return 'bg-[#ee7d77]/20 text-[#ff9993] border-[#ee7d77]/30'
  if (value >= 75) return 'bg-[#7f2927] text-[#ff9993] border-[#ee7d77]/30'
  if (value >= 60) return 'bg-[#f97316]/20 text-[#f97316] border-[#f97316]/30'
  if (value >= 40) return 'bg-[#e8a020]/20 text-[#e8a020] border-[#e8a020]/30'
  return 'bg-[#003a2a] text-[#20c472] border-[#20c472]/30'
}

// For "higher = better" metrics (confidence, trust)
function getInverseColorClasses(value: number): string {
  if (value >= 75) return 'bg-[#003a2a] text-[#20c472] border-[#20c472]/30'
  if (value >= 60) return 'bg-[#0a2a5e] text-[#4895EF] border-[#4895EF]/30'
  if (value >= 40) return 'bg-[#e8a020]/20 text-[#e8a020] border-[#e8a020]/30'
  return 'bg-[#7f2927] text-[#ff9993] border-[#ee7d77]/30'
}

const inverseVariants = new Set<Variant>(['confidence', 'trust'])

export function ScoreBadge({ label, value, variant }: ScoreBadgeProps) {
  const colorFn = variant && inverseVariants.has(variant) ? getInverseColorClasses : getColorClasses
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 text-[0.625rem] font-black uppercase',
        colorFn(value)
      )}
      data-variant={variant}
    >
      {label && <span className="opacity-70">{label}</span>}
      <span>{value}</span>
    </span>
  )
}
