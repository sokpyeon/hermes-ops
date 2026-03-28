import Link from 'next/link'
import { ThesisCluster } from '@/lib/types/domain'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { RecommendationBadge } from '@/components/shared/RecommendationBadge'
import { cn } from '@/lib/utils/cn'

interface ThesisHeaderProps {
  cluster: ThesisCluster
}

export function ThesisHeader({ cluster }: ThesisHeaderProps) {
  const updatedAt = new Date(cluster.updatedAt)
  const timeStr = updatedAt.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div className="space-y-3">
      <Link
        href="/radar"
        className="inline-flex items-center gap-1 text-xs text-[#64748b] hover:text-[#94a3b8] transition-colors"
      >
        <span>&larr;</span>
        <span>Back to Radar</span>
      </Link>

      <h1 className="text-xl font-semibold text-[#e2e8f0]">
        {cluster.title}
      </h1>

      <div className="flex items-center gap-3 flex-wrap">
        <span
          className={cn(
            'inline-flex items-center rounded-md border border-[#1e293b] bg-[#1e293b]/50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#94a3b8]'
          )}
        >
          {cluster.category}
        </span>
        <StatusBadge status={cluster.status} />
        <RecommendationBadge recommendation={cluster.recommendation} />
        <span className="text-xs text-[#475569]">
          Updated {timeStr}
        </span>
      </div>
    </div>
  )
}
