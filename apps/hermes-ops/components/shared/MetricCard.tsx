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
  default: 'border-[#1e293b]',
  danger: 'border-red-500/30',
  warning: 'border-amber-500/30',
  success: 'border-emerald-500/30',
}

const trendConfig = {
  up: { icon: TrendingUp, color: 'text-emerald-400' },
  down: { icon: TrendingDown, color: 'text-red-400' },
  flat: { icon: Minus, color: 'text-[#64748b]' },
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
        'rounded-lg border bg-[#111827] p-4',
        variantBorder[variant]
      )}
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">{label}</p>
      <div className="mt-1 flex items-end gap-2">
        <span className="text-2xl font-semibold text-white">{value}</span>
        {trend && TrendIcon && (
          <span className={cn('mb-0.5 flex items-center gap-1 text-xs', trendConfig[trend].color)}>
            <TrendIcon className="h-3.5 w-3.5" />
            {trendLabel && <span>{trendLabel}</span>}
          </span>
        )}
      </div>
    </div>
  )
}
