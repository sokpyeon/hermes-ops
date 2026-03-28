import { cn } from '@/lib/utils/cn'

type Status = 'review_now' | 'monitor_closely' | 'low_priority' | 'hold' | 'reject'

interface StatusBadgeProps {
  status: Status
}

const statusConfig: Record<Status, { label: string; color: string; dotColor: string }> = {
  review_now: {
    label: 'REVIEW NOW',
    color: 'bg-red-500/15 text-red-400 border-red-500/30',
    dotColor: 'bg-red-500',
  },
  monitor_closely: {
    label: 'MONITOR',
    color: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    dotColor: 'bg-amber-500',
  },
  low_priority: {
    label: 'LOW PRIORITY',
    color: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30',
    dotColor: 'bg-indigo-500',
  },
  hold: {
    label: 'HOLD',
    color: 'bg-slate-500/15 text-slate-400 border-slate-500/30',
    dotColor: 'bg-slate-500',
  },
  reject: {
    label: 'REJECT',
    color: 'bg-gray-700/30 text-gray-400 border-gray-600/30',
    dotColor: 'bg-gray-500',
  },
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status]

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider',
        config.color
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', config.dotColor)} />
      {config.label}
    </span>
  )
}
