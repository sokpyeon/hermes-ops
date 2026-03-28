import { cn } from '@/lib/utils/cn'

interface TrustIndicatorProps {
  score: number
  showLabel?: boolean
  size?: 'sm' | 'md'
}

function getTrustLabel(score: number): string {
  if (score >= 80) return 'HIGH'
  if (score >= 60) return 'STRONG'
  if (score >= 40) return 'LIMITED'
  return 'LOW'
}

function getTrustColor(score: number): { bar: string; text: string } {
  if (score >= 80) return { bar: 'bg-[#2A9D8F]', text: 'text-[#2A9D8F]' }
  if (score >= 60) return { bar: 'bg-[#a4c9ff]', text: 'text-[#a4c9ff]' }
  if (score >= 40) return { bar: 'bg-[#e8a020]', text: 'text-[#e8a020]' }
  return { bar: 'bg-[#ee7d77]', text: 'text-[#ee7d77]' }
}

export function TrustIndicator({ score, showLabel = true, size = 'sm' }: TrustIndicatorProps) {
  const label = getTrustLabel(score)
  const colors = getTrustColor(score)
  const barHeight = size === 'sm' ? 'h-1.5' : 'h-2.5'
  const textSize = size === 'sm' ? 'text-[0.625rem]' : 'text-xs'

  return (
    <div className="flex items-center gap-2">
      <div className={cn('w-12 overflow-hidden bg-[#141a25]', barHeight)}>
        <div
          className={cn('h-full transition-all', colors.bar)}
          style={{ width: `${Math.min(100, Math.max(0, score))}%` }}
        />
      </div>
      {showLabel && (
        <span className={cn('font-bold uppercase', textSize, colors.text)}>
          {label}
        </span>
      )}
    </div>
  )
}
