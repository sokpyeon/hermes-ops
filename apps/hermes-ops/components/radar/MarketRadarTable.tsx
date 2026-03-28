'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { UserPlus, Eye, AlertTriangle } from 'lucide-react'
import { ThesisCluster } from '@/lib/types/domain'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { ScoreBadge } from '@/components/shared/ScoreBadge'
import { RecommendationBadge } from '@/components/shared/RecommendationBadge'

interface MarketRadarTableProps {
  items: ThesisCluster[]
}

function timeAgo(date: string): string {
  const ms = Date.now() - new Date(date).getTime()
  const mins = Math.floor(ms / 60000)
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}

export function MarketRadarTable({ items }: MarketRadarTableProps) {
  const router = useRouter()
  return (
    <div className="overflow-hidden rounded-lg border border-[#1e293b] bg-[#111827]">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[#0a0f1a]">
              <th className="px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
                Status
              </th>
              <th className="px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
                Title
              </th>
              <th className="px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
                League
              </th>
              <th className="px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
                Vuln
              </th>
              <th className="px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
                Urgency
              </th>
              <th className="px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
                Conf
              </th>
              <th className="px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
                Contra
              </th>
              <th className="px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
                Trust
              </th>
              <th className="px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
                Exposure
              </th>
              <th className="px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
                Action
              </th>
              <th className="px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
                Updated
              </th>
              <th className="px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
                Ops
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr
                key={item.id}
                className="border-b border-[#1e293b] transition-colors hover:bg-[#1a2332] cursor-pointer"
                onClick={() => router.push(`/thesis/${item.id}`)}
              >
                <td className="px-3 py-2.5">
                  <StatusBadge status={item.status} />
                </td>
                <td className="px-3 py-2.5">
                  <Link
                    href={`/thesis/${item.id}`}
                    className="text-sm font-medium text-[#e2e8f0] hover:text-[#2d7ff9] transition-colors"
                  >
                    {item.title}
                  </Link>
                </td>
                <td className="px-3 py-2.5">
                  <span className="rounded bg-[#1e293b] px-2 py-0.5 text-xs text-[#94a3b8]">
                    {item.category}
                  </span>
                </td>
                <td className="px-3 py-2.5">
                  <ScoreBadge label="" value={item.vulnerabilityScore} variant="vulnerability" />
                </td>
                <td className="px-3 py-2.5">
                  <ScoreBadge label="" value={item.urgencyScore} variant="urgency" />
                </td>
                <td className="px-3 py-2.5">
                  <ScoreBadge label="" value={item.confidenceScore} variant="confidence" />
                </td>
                <td className="px-3 py-2.5">
                  <ScoreBadge label="" value={item.contradictionScore} variant="contradiction" />
                </td>
                <td className="px-3 py-2.5">
                  <ScoreBadge label="" value={item.trustScore} variant="trust" />
                </td>
                <td className="px-3 py-2.5">
                  <ScoreBadge label="" value={item.exposureSensitivityScore} variant="exposure" />
                </td>
                <td className="px-3 py-2.5">
                  <RecommendationBadge recommendation={item.recommendation} />
                </td>
                <td className="px-3 py-2.5 text-xs text-[#64748b] whitespace-nowrap">
                  {timeAgo(item.updatedAt)}
                </td>
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="rounded p-1 text-[#64748b] transition-colors hover:bg-[#1e293b] hover:text-[#2d7ff9]"
                      title="Assign"
                    >
                      <UserPlus className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="rounded p-1 text-[#64748b] transition-colors hover:bg-[#1e293b] hover:text-[#2d7ff9]"
                      title="Monitor"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="rounded p-1 text-[#64748b] transition-colors hover:bg-[#1e293b] hover:text-amber-400"
                      title="Escalate"
                    >
                      <AlertTriangle className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={12} className="px-3 py-8 text-center text-sm text-[#64748b]">
                  No clusters match the current filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
