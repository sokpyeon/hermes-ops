'use client'

import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils/cn'
import { RecommendationBadge } from '@/components/shared/RecommendationBadge'
import { TrustIndicator } from '@/components/shared/TrustIndicator'
import { ContradictionChip } from '@/components/shared/ContradictionChip'
import { LoadingState } from '@/components/shared/LoadingState'
import { useQueueStore } from '@/lib/store'
import {
  X,
  UserPlus,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ExternalLink,
} from 'lucide-react'

type QueueItem = {
  id: string
  clusterId: string
  assignedTo?: string
  priority: 'critical' | 'high' | 'medium' | 'low'
  recommendation: string
  status: string
  createdAt: string
  updatedAt: string
  clusterTitle?: string
  clusterCategory?: string
}

type ThesisData = {
  recommendationReason: string
  trustSummary: string
  contradictionSummary: string
  cluster: {
    trustScore: number
    contradictionScore: number
  }
}

interface QueueContextDrawerProps {
  item: QueueItem
  onClose: () => void
}

const priorityConfig: Record<string, { label: string; color: string }> = {
  critical: { label: 'CRITICAL', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
  high: { label: 'HIGH', color: 'bg-orange-500/20 text-orange-400 border-orange-500/30' },
  medium: { label: 'MEDIUM', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
  low: { label: 'LOW', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
}

const queueStatusConfig: Record<string, { label: string; dotColor: string; textColor: string }> = {
  unassigned: { label: 'UNASSIGNED', dotColor: 'bg-slate-400', textColor: 'text-slate-400' },
  assigned: { label: 'ASSIGNED', dotColor: 'bg-blue-400', textColor: 'text-blue-400' },
  reviewing: { label: 'REVIEWING', dotColor: 'bg-amber-400', textColor: 'text-amber-400' },
  resolved: { label: 'RESOLVED', dotColor: 'bg-emerald-400', textColor: 'text-emerald-400' },
  dismissed: { label: 'DISMISSED', dotColor: 'bg-gray-500', textColor: 'text-gray-500' },
}

const actionStatusLabels: Record<string, { label: string; dotColor: string; textColor: string }> = {
  assigned: { label: 'ASSIGNED TO YOU', dotColor: 'bg-blue-400', textColor: 'text-blue-400' },
  escalated: { label: 'ESCALATED', dotColor: 'bg-amber-400', textColor: 'text-amber-400' },
  reviewed: { label: 'REVIEWED', dotColor: 'bg-emerald-400', textColor: 'text-emerald-400' },
  dismissed: { label: 'DISMISSED', dotColor: 'bg-gray-500', textColor: 'text-gray-500' },
}

export function QueueContextDrawer({ item, onClose }: QueueContextDrawerProps) {
  const [thesis, setThesis] = useState<ThesisData | null>(null)
  const [loading, setLoading] = useState(true)
  const { actions, assignToSelf, escalate, markReviewed, dismiss } = useQueueStore()

  const currentAction = actions[item.id]

  useEffect(() => {
    setLoading(true)
    fetch(`/api/thesis/${item.clusterId}`)
      .then(r => r.json())
      .then(d => {
        setThesis(d)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [item.clusterId])

  const priority = priorityConfig[item.priority] ?? priorityConfig.low
  const effectiveStatus = currentAction
    ? actionStatusLabels[currentAction.action]
    : (queueStatusConfig[item.status] ?? queueStatusConfig.unassigned)

  return (
    <div className="w-[380px] shrink-0 border-l border-[#1e293b] bg-[#111827] overflow-y-auto">
      {/* Header */}
      <div className="flex items-start justify-between border-b border-[#1e293b] p-4">
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold text-[#e2e8f0] leading-tight">
            {item.clusterTitle ?? 'Untitled'}
          </h2>
          {item.clusterCategory && (
            <span className="mt-1 inline-block text-[10px] uppercase tracking-wider text-[#475569]">
              {item.clusterCategory}
            </span>
          )}
        </div>
        <button
          onClick={onClose}
          className="ml-2 shrink-0 rounded p-1 text-[#64748b] transition-colors hover:bg-[#1e293b] hover:text-[#e2e8f0]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#1e293b] px-4 py-3">
        <span
          className={cn(
            'inline-flex rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider',
            priority.color
          )}
        >
          {priority.label}
        </span>
        <span className={cn('inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider', effectiveStatus.textColor)}>
          <span className={cn('h-1.5 w-1.5 rounded-full', effectiveStatus.dotColor)} />
          {effectiveStatus.label}
        </span>
        <RecommendationBadge
          recommendation={item.recommendation as Parameters<typeof RecommendationBadge>[0]['recommendation']}
        />
      </div>

      {/* Thesis details */}
      {loading ? (
        <div className="border-b border-[#1e293b] p-4">
          <LoadingState message="Loading thesis..." />
        </div>
      ) : thesis ? (
        <>
          {/* Rationale */}
          <div className="border-b border-[#1e293b] px-4 py-3">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
              Rationale
            </p>
            <p className="text-xs leading-relaxed text-[#94a3b8]">
              {thesis.recommendationReason}
            </p>
          </div>

          {/* Trust and Contradiction */}
          <div className="border-b border-[#1e293b] px-4 py-3">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
              Scores
            </p>
            <div className="space-y-3">
              <div>
                <p className="mb-1 text-[10px] text-[#475569]">Trust</p>
                <TrustIndicator score={thesis.cluster.trustScore} size="sm" />
              </div>
              <div>
                <p className="mb-1 text-[10px] text-[#475569]">Contradiction</p>
                <ContradictionChip score={thesis.cluster.contradictionScore} />
              </div>
            </div>
          </div>
        </>
      ) : null}

      {/* Assignment */}
      <div className="border-b border-[#1e293b] px-4 py-3">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
          Assignment
        </p>
        {currentAction?.action === 'assigned' ? (
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2d7ff9]/20 text-[10px] font-semibold text-[#2d7ff9]">
              OP
            </span>
            <span className="text-xs text-[#94a3b8]">You (Operator)</span>
          </div>
        ) : item.assignedTo ? (
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1e293b] text-[10px] font-semibold text-[#94a3b8]">
              {item.assignedTo.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
            </span>
            <span className="text-xs text-[#94a3b8]">{item.assignedTo}</span>
          </div>
        ) : (
          <span className="text-xs text-[#475569]">Unassigned</span>
        )}
      </div>

      {/* Actions */}
      <div className="space-y-2 px-4 py-4">
        {currentAction ? (
          <div className="rounded-lg border border-[#1e293b] bg-[#0f1729] px-3 py-3 text-center text-xs text-[#94a3b8]">
            Action taken: <span className="font-semibold text-[#e2e8f0]">{currentAction.action}</span>
          </div>
        ) : (
          <>
            <button
              onClick={() => assignToSelf(item.id)}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#1e293b] bg-[#0f1729] px-3 py-2 text-xs font-medium text-[#2d7ff9] transition-colors hover:bg-[#1a2332]"
            >
              <UserPlus className="h-3.5 w-3.5" />
              Assign to Self
            </button>
            <button
              onClick={() => escalate(item.id)}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#1e293b] bg-[#0f1729] px-3 py-2 text-xs font-medium text-[#f59e0b] transition-colors hover:bg-[#1a2332]"
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              Escalate
            </button>
            <button
              onClick={() => markReviewed(item.id)}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#1e293b] bg-[#0f1729] px-3 py-2 text-xs font-medium text-[#22c55e] transition-colors hover:bg-[#1a2332]"
            >
              <CheckCircle className="h-3.5 w-3.5" />
              Mark Reviewed
            </button>
            <button
              onClick={() => dismiss(item.id)}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#1e293b] bg-[#0f1729] px-3 py-2 text-xs font-medium text-[#ef4444] transition-colors hover:bg-[#1a2332]"
            >
              <XCircle className="h-3.5 w-3.5" />
              Dismiss
            </button>
          </>
        )}
      </div>

      {/* Link to full thesis */}
      <div className="px-4 pb-4">
        <a
          href={`/thesis/${item.clusterId}`}
          className="flex items-center justify-center gap-2 rounded-lg border border-[#1e293b] px-3 py-2 text-xs font-medium text-[#64748b] transition-colors hover:bg-[#1a2332] hover:text-[#e2e8f0]"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Full Thesis View
        </a>
      </div>
    </div>
  )
}
