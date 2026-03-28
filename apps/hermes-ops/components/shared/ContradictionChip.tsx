import { cn } from '@/lib/utils/cn'

interface ContradictionChipProps {
  score: number
}

function getTier(score: number): { label: string; color: string } {
  if (score >= 75) return { label: 'Severe', color: 'bg-[#7f2927] text-[#ff9993]' }
  if (score >= 50) return { label: 'High', color: 'bg-[#ee7d77]/20 text-[#ee7d77]' }
  if (score >= 25) return { label: 'Moderate', color: 'bg-[#e8a020]/20 text-[#e8a020]' }
  return { label: 'Low', color: 'bg-[#003a2a] text-[#20c472]' }
}

export function ContradictionChip({ score }: ContradictionChipProps) {
  const tier = getTier(score)

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 text-[0.625rem] font-black uppercase',
        tier.color
      )}
    >
      <span>{score}</span>
      <span className="opacity-70">{tier.label}</span>
    </span>
  )
}
