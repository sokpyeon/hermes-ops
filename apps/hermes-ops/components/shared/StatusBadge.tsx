import { cn } from '@/lib/utils/cn'

type Status = 'review_now' | 'monitor_closely' | 'low_priority' | 'hold' | 'reject'

interface StatusBadgeProps {
  status: Status
}

const statusConfig: Record<Status, { label: string; color: string; dotColor: string }> = {
  review_now: {
    label: 'REVIEW NOW',
    color: 'bg-[#7f2927] text-[#ff9993]',
    dotColor: 'bg-[#ee7d77]',
  },
  monitor_closely: {
    label: 'MONITOR',
    color: 'bg-[#e8a020]/20 text-[#e8a020]',
    dotColor: 'bg-[#e8a020]',
  },
  low_priority: {
    label: 'LOW PRIORITY',
    color: 'bg-[#0a2a5e] text-[#4895EF]',
    dotColor: 'bg-[#4895EF]',
  },
  hold: {
    label: 'HOLD',
    color: 'bg-[#1d2637] text-[#a2abc1] border border-[#3f485a]/30',
    dotColor: 'bg-[#6c768a]',
  },
  reject: {
    label: 'REJECT',
    color: 'bg-[#1d2637] text-[#6c768a]',
    dotColor: 'bg-[#3f485a]',
  },
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status]

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider',
        config.color
      )}
    >
      <span className={cn('h-1.5 w-1.5', config.dotColor)} />
      {config.label}
    </span>
  )
}
