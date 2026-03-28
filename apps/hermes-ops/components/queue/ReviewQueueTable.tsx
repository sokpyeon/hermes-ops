'use client'

import { cn } from '@/lib/utils/cn'
import { RecommendationBadge } from '@/components/shared/RecommendationBadge'
import { useQueueStore } from '@/lib/store'
import { UserPlus, AlertTriangle, CheckCircle, XCircle } from 'lucide-react'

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

interface ReviewQueueTableProps {
  items: QueueItem[]
  selectedId: string | null
  onSelect: (id: string | null) => void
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

const actionStatusMap: Record<string, { label: string; dotColor: string; textColor: string }> = {
  assigned: { label: 'ASSIGNED (YOU)', dotColor: 'bg-blue-400', textColor: 'text-blue-400' },
  escalated: { label: 'ESCALATED', dotColor: 'bg-amber-400', textColor: 'text-amber-400' },
  reviewed: { label: 'REVIEWED', dotColor: 'bg-emerald-400', textColor: 'text-emerald-400' },
  dismissed: { label: 'DISMISSED', dotColor: 'bg-gray-500', textColor: 'text-gray-500' },
}

const BASE_TIME = new Date('2026-03-27T12:00:00Z').getTime()

function timeAgo(date: string): string {
  const ms = BASE_TIME - new Date(date).getTime()
  const mins = Math.floor(ms / 60000)
  if (mins < 60) return `${mins}m`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h`
  return `${Math.floor(hours / 24)}d`
}

function slaStatus(date: string): { label: string; color: string } {
  const hours = (BASE_TIME - new Date(date).getTime()) / 3600000
  if (hours > 4) return { label: 'OVERDUE', color: '#ef4444' }
  if (hours > 2) return { label: 'AGING', color: '#f59e0b' }
  return { label: 'OK', color: '#22c55e' }
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function ReviewQueueTable({ items, selectedId, onSelect }: ReviewQueueTableProps) {
  const { actions, assignToSelf, escalate, markReviewed, dismiss } = useQueueStore()

  return (
    <div className="overflow-hidden rounded-lg border border-[#1e293b] bg-[#0f1729]">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[#1e293b] text-left">
            <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">Priority</th>
            <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">Title</th>
            <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">Assigned</th>
            <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">Recommendation</th>
            <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">Status</th>
            <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">SLA</th>
            <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => {
            const priority = priorityConfig[item.priority] ?? priorityConfig.low
            const itemAction = actions[item.id]
            const queueStatus = itemAction
              ? actionStatusMap[itemAction.action]
              : (queueStatusConfig[item.status] ?? queueStatusConfig.unassigned)
            const sla = slaStatus(item.createdAt)
            const isSelected = selectedId === item.id
            const hasAction = !!itemAction

            return (
              <tr
                key={item.id}
                className={cn(
                  'cursor-pointer border-b border-[#1e293b] transition-colors',
                  isSelected
                    ? 'bg-[#1a2332] border-l-2 border-l-[#2d7ff9]'
                    : 'hover:bg-[#111d2e]'
                )}
                onClick={() => onSelect(isSelected ? null : item.id)}
              >
                {/* Priority */}
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      'inline-flex rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider',
                      priority.color
                    )}
                  >
                    {priority.label}
                  </span>
                </td>

                {/* Title */}
                <td className="px-4 py-3">
                  <span className="font-medium text-[#e2e8f0]">{item.clusterTitle ?? 'Untitled'}</span>
                  {item.clusterCategory && (
                    <span className="ml-2 text-[10px] uppercase tracking-wider text-[#475569]">
                      {item.clusterCategory}
                    </span>
                  )}
                </td>

                {/* Assigned */}
                <td className="px-4 py-3">
                  {itemAction?.action === 'assigned' ? (
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2d7ff9]/20 text-[10px] font-semibold text-[#2d7ff9]">
                        OP
                      </span>
                      <span className="text-xs text-[#2d7ff9]">You</span>
                    </div>
                  ) : item.assignedTo ? (
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1e293b] text-[10px] font-semibold text-[#94a3b8]">
                        {getInitials(item.assignedTo)}
                      </span>
                      <span className="text-xs text-[#94a3b8]">{item.assignedTo}</span>
                    </div>
                  ) : (
                    <span className="text-xs text-[#475569]">Unassigned</span>
                  )}
                </td>

                {/* Recommendation */}
                <td className="px-4 py-3">
                  <RecommendationBadge
                    recommendation={item.recommendation as Parameters<typeof RecommendationBadge>[0]['recommendation']}
                  />
                </td>

                {/* Status */}
                <td className="px-4 py-3">
                  <span className={cn('inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider', queueStatus.textColor)}>
                    <span className={cn('h-1.5 w-1.5 rounded-full', queueStatus.dotColor)} />
                    {queueStatus.label}
                  </span>
                </td>

                {/* SLA */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#94a3b8]">{timeAgo(item.createdAt)}</span>
                    <span
                      className="text-[10px] font-bold uppercase tracking-wider"
                      style={{ color: sla.color }}
                    >
                      {sla.label}
                    </span>
                  </div>
                </td>

                {/* Actions */}
                <td className="px-4 py-3">
                  {hasAction ? (
                    <span className="text-[10px] text-[#64748b]">Done</span>
                  ) : (
                    <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}>
                      <button
                        onClick={() => assignToSelf(item.id)}
                        className="rounded p-1 text-[#64748b] transition-colors hover:bg-[#1e293b] hover:text-[#2d7ff9]"
                        title="Assign to self"
                      >
                        <UserPlus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => escalate(item.id)}
                        className="rounded p-1 text-[#64748b] transition-colors hover:bg-[#1e293b] hover:text-[#f59e0b]"
                        title="Escalate"
                      >
                        <AlertTriangle className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => markReviewed(item.id)}
                        className="rounded p-1 text-[#64748b] transition-colors hover:bg-[#1e293b] hover:text-[#22c55e]"
                        title="Mark reviewed"
                      >
                        <CheckCircle className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => dismiss(item.id)}
                        className="rounded p-1 text-[#64748b] transition-colors hover:bg-[#1e293b] hover:text-[#ef4444]"
                        title="Dismiss"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
