import { cn } from '@/lib/utils/cn'

interface TrustIndicatorProps {
  score: number
  showLabel?: boolean
  size?: 'sm' | 'md'
}

function getTrustLabel(score: number): string {
  if (score >= 80) return 'High Integrity'
  if (score >= 60) return 'Strong'
  if (score >= 40) return 'Limited'
  return 'Weak'
}

function getTrustColor(score: number): { bar: string; text: string } {
  if (score >= 80) return { bar: 'bg-[#2d7ff9]', text: 'text-[#2d7ff9]' }
  if (score >= 60) return { bar: 'bg-emerald-500', text: 'text-emerald-400' }
  if (score >= 40) return { bar: 'bg-yellow-500', text: 'text-yellow-400' }
  return { bar: 'bg-red-500', text: 'text-red-400' }
}

export function TrustIndicator({ score, showLabel = true, size = 'sm' }: TrustIndicatorProps) {
  const label = getTrustLabel(score)
  const colors = getTrustColor(score)
  const barHeight = size === 'sm' ? 'h-1.5' : 'h-2.5'
  const textSize = size === 'sm' ? 'text-xs' : 'text-sm'

  return (
    <div className="flex flex-col gap-1">
      {showLabel && (
        <div className={cn('flex items-center justify-between', textSize)}>
          <span className={cn('font-medium', colors.text)}>{label}</span>
          <span className="text-[#64748b]">{score}</span>
        </div>
      )}
      <div className={cn('w-full overflow-hidden rounded-full bg-[#1e293b]', barHeight)}>
        <div
          className={cn('h-full rounded-full transition-all', colors.bar)}
          style={{ width: `${Math.min(100, Math.max(0, score))}%` }}
        />
      </div>
    </div>
  )
}
