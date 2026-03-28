import { cn } from '@/lib/utils/cn'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface MiniTrendProps {
  direction: 'up' | 'down' | 'flat'
  label?: string
}

const config = {
  up: { icon: TrendingUp, color: 'text-emerald-400' },
  down: { icon: TrendingDown, color: 'text-red-400' },
  flat: { icon: Minus, color: 'text-[#64748b]' },
}

export function MiniTrend({ direction, label }: MiniTrendProps) {
  const { icon: Icon, color } = config[direction]

  return (
    <span className={cn('inline-flex items-center gap-1 text-xs', color)}>
      <Icon className="h-3.5 w-3.5" />
      {label && <span>{label}</span>}
    </span>
  )
}
