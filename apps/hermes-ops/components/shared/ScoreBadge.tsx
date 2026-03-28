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

function getColorClasses(value: number): string {
  if (value >= 80) return 'bg-red-500/20 text-red-400 border-red-500/30'
  if (value >= 60) return 'bg-orange-500/20 text-orange-400 border-orange-500/30'
  if (value >= 40) return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
  return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
}

export function ScoreBadge({ label, value, variant }: ScoreBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium',
        getColorClasses(value)
      )}
      data-variant={variant}
    >
      <span className="opacity-70">{label}</span>
      <span className="font-semibold">{value}</span>
    </span>
  )
}
