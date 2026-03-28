import { cn } from '@/lib/utils/cn'

interface ContradictionChipProps {
  score: number
}

function getTier(score: number): { label: string; color: string } {
  if (score >= 75) return { label: 'Severe', color: 'bg-red-500/20 text-red-400 border-red-500/30' }
  if (score >= 50)
    return { label: 'High', color: 'bg-orange-500/20 text-orange-400 border-orange-500/30' }
  if (score >= 25)
    return { label: 'Moderate', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' }
  return { label: 'Low', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' }
}

export function ContradictionChip({ score }: ContradictionChipProps) {
  const tier = getTier(score)

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium',
        tier.color
      )}
    >
      <span className="font-semibold">{score}</span>
      <span className="opacity-70">{tier.label}</span>
    </span>
  )
}
