import { cn } from '@/lib/utils/cn'
import {
  Eye,
  Activity,
  DollarSign,
  Maximize2,
  Shield,
  Pause,
  Minus,
  AlertTriangle,
  type LucideIcon,
} from 'lucide-react'

type Recommendation =
  | 'review_now'
  | 'monitor'
  | 'reprice'
  | 'widen'
  | 'limit'
  | 'suspend_review'
  | 'no_action'
  | 'escalate'

interface RecommendationBadgeProps {
  recommendation: Recommendation
}

const recommendationConfig: Record<
  Recommendation,
  { label: string; icon: LucideIcon; color: string }
> = {
  review_now: {
    label: 'Review Now',
    icon: Eye,
    color: 'bg-[#7f2927] text-[#ff9993]',
  },
  monitor: {
    label: 'Monitor',
    icon: Activity,
    color: 'bg-[#e8a020]/20 text-[#e8a020]',
  },
  reprice: {
    label: 'Reprice',
    icon: DollarSign,
    color: 'bg-[#a855f7]/15 text-[#a855f7]',
  },
  widen: {
    label: 'Widen',
    icon: Maximize2,
    color: 'bg-[#0a2a5e] text-[#4895EF]',
  },
  limit: {
    label: 'Limit',
    icon: Shield,
    color: 'bg-[#f97316]/15 text-[#f97316]',
  },
  suspend_review: {
    label: 'Suspend',
    icon: Pause,
    color: 'bg-[#1d2637] text-[#a2abc1] border border-[#3f485a]/30',
  },
  no_action: {
    label: 'No Action',
    icon: Minus,
    color: 'bg-[#1d2637] text-[#6c768a] border border-[#3f485a]/30',
  },
  escalate: {
    label: 'Escalate',
    icon: AlertTriangle,
    color: 'bg-[#7f2927] text-[#ff9993]',
  },
}

export function RecommendationBadge({ recommendation }: RecommendationBadgeProps) {
  const config = recommendationConfig[recommendation]
  const Icon = config.icon

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-0.5 text-[0.625rem] font-black uppercase tracking-wider',
        config.color
      )}
    >
      <Icon className="h-3 w-3" />
      {config.label}
    </span>
  )
}
