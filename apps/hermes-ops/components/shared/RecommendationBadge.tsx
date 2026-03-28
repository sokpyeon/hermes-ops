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
    color: 'bg-red-500/15 text-red-400 border-red-500/30',
  },
  monitor: {
    label: 'Monitor',
    icon: Activity,
    color: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  },
  reprice: {
    label: 'Reprice',
    icon: DollarSign,
    color: 'bg-violet-500/15 text-violet-400 border-violet-500/30',
  },
  widen: {
    label: 'Widen',
    icon: Maximize2,
    color: 'bg-[#2d7ff9]/15 text-[#2d7ff9] border-[#2d7ff9]/30',
  },
  limit: {
    label: 'Limit',
    icon: Shield,
    color: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
  },
  suspend_review: {
    label: 'Suspend',
    icon: Pause,
    color: 'bg-slate-500/15 text-slate-400 border-slate-500/30',
  },
  no_action: {
    label: 'No Action',
    icon: Minus,
    color: 'bg-gray-500/15 text-gray-400 border-gray-500/30',
  },
  escalate: {
    label: 'Escalate',
    icon: AlertTriangle,
    color: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
  },
}

export function RecommendationBadge({ recommendation }: RecommendationBadgeProps) {
  const config = recommendationConfig[recommendation]
  const Icon = config.icon

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        config.color
      )}
    >
      <Icon className="h-3 w-3" />
      {config.label}
    </span>
  )
}
