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
  critical: { label: 'CRITICAL', color: 'bg-[#7f2927] text-[#ff9993]' },
  high: { label: 'HIGH', color: 'bg-[#2A9D8F]/10 text-[#2A9D8F]' },
  medium: { label: 'MEDIUM', color: 'bg-[#1d2637] text-[#a2abc1]' },
  low: { label: 'LOW', color: 'bg-[#0a2a5e] text-[#4895EF]' },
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
  if (hours > 4) return { label: 'OVERDUE', color: '#ee7d77' }
  if (hours > 2) return { label: 'AGING', color: '#e8a020' }
  return { label: 'OK', color: '#20c472' }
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
    <div className="overflow-hidden border border-[#3f485a]/15 bg-[#141a25]">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[#3f485a]/15 bg-[#18202e] text-left">
            <th className="px-4 py-3 text-[0.6875rem] font-bold uppercase tracking-widest text-[#a2abc1]">Priority</th>
            <th className="px-4 py-3 text-[0.6875rem] font-bold uppercase tracking-widest text-[#a2abc1]">Title</th>
            <th className="px-4 py-3 text-[0.6875rem] font-bold uppercase tracking-widest text-[#a2abc1]">Assigned</th>
            <th className="px-4 py-3 text-[0.6875rem] font-bold uppercase tracking-widest text-[#a2abc1]">Recommendation</th>
            <th className="px-4 py-3 text-[0.6875rem] font-bold uppercase tracking-widest text-[#a2abc1]">Status</th>
            <th className="px-4 py-3 text-[0.6875rem] font-bold uppercase tracking-widest text-[#a2abc1]">SLA</th>
            <th className="px-4 py-3 text-[0.6875rem] font-bold uppercase tracking-widest text-[#a2abc1]">Actions</th>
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
                  'cursor-pointer border-b border-[#3f485a]/15 transition-colors',
                  isSelected
                    ? 'bg-[#1d2637] border-l-2 border-l-[#a4c9ff]'
                    : 'hover:bg-[#1d2637]'
                )}
                onClick={() => onSelect(isSelected ? null : item.id)}
              >
                {/* Priority */}
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      'inline-flex px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider',
                      priority.color
                    )}
                  >
                    {priority.label}
                  </span>
                </td>

                {/* Title */}
                <td className="px-4 py-3">
                  <span className="font-medium text-[#dce5fd]">{item.clusterTitle ?? 'Unlinked Cluster'}</span>
                  {item.clusterCategory && (
                    <span className="ml-2 text-[10px] uppercase tracking-wider text-[#3f485a]">
                      {item.clusterCategory}
                    </span>
                  )}
                </td>

                {/* Assigned */}
                <td className="px-4 py-3">
                  {itemAction?.action === 'assigned' ? (
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#a4c9ff]/20 text-[10px] font-semibold text-[#a4c9ff]">
                        OP
                      </span>
                      <span className="text-xs text-[#a4c9ff]">You</span>
                    </div>
                  ) : item.assignedTo ? (
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#3f485a] text-[10px] font-semibold text-[#a2abc1]">
                        {getInitials(item.assignedTo)}
                      </span>
                      <span className="text-xs text-[#a2abc1]">{item.assignedTo}</span>
                    </div>
                  ) : (
                    <span className="text-xs text-[#3f485a]">Unassigned</span>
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
                    <span className="text-xs text-[#a2abc1]">{timeAgo(item.createdAt)}</span>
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
                    <span className="text-[10px] text-[#a2abc1]">Done</span>
                  ) : (
                    <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}>
                      <button
                        onClick={() => assignToSelf(item.id)}
                        className="p-1 text-[#a2abc1] transition-colors hover:bg-[#3f485a] hover:text-[#a4c9ff]"
                        title="Assign to desk"
                      >
                        <UserPlus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => escalate(item.id)}
                        className="p-1 text-[#a2abc1] transition-colors hover:bg-[#3f485a] hover:text-[#e8a020]"
                        title="Escalate"
                      >
                        <AlertTriangle className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => markReviewed(item.id)}
                        className="p-1 text-[#a2abc1] transition-colors hover:bg-[#3f485a] hover:text-[#20c472]"
                        title="Mark Reviewed"
                      >
                        <CheckCircle className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => dismiss(item.id)}
                        className="p-1 text-[#a2abc1] transition-colors hover:bg-[#3f485a] hover:text-[#ee7d77]"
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
