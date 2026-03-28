import { cn } from '@/lib/utils/cn'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface MetricCardProps {
  label: string
  value: string | number
  trend?: 'up' | 'down' | 'flat'
  trendLabel?: string
  variant?: 'default' | 'danger' | 'warning' | 'success'
}

const variantBorder: Record<string, string> = {
  default: 'border-l-[#a4c9ff]',
  danger: 'border-l-[#ee7d77]',
  warning: 'border-l-[#e8a020]',
  success: 'border-l-[#2A9D8F]',
}

const trendConfig = {
  up: { icon: TrendingUp, color: 'text-[#20c472]' },
  down: { icon: TrendingDown, color: 'text-[#ee7d77]' },
  flat: { icon: Minus, color: 'text-[#6c768a]' },
}

export function MetricCard({
  label,
  value,
  trend,
  trendLabel,
  variant = 'default',
}: MetricCardProps) {
  const TrendIcon = trend ? trendConfig[trend].icon : null

  return (
    <div
      className={cn(
        'border-l-4 bg-[#141a25] p-5 h-24 flex flex-col justify-center',
        variantBorder[variant]
      )}
    >
      <p className="text-[10px] font-bold uppercase tracking-wider text-[#a2abc1] mb-1">{label}</p>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-mono font-bold text-[#dce5fd]">{value}</span>
        {trend && TrendIcon && (
          <span className={cn('flex items-center gap-1 text-xs', trendConfig[trend].color)}>
            <TrendIcon className="h-3.5 w-3.5" />
            {trendLabel && <span className="text-[0.625rem] font-bold uppercase">{trendLabel}</span>}
          </span>
        )}
      </div>
    </div>
  )
}
