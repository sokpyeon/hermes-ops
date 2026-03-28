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
    <div className="overflow-hidden border border-[#3f485a]/15 bg-[#141a25]">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[#0b0e14]">
              <th className="px-3 py-2.5 text-left text-[0.6875rem] uppercase tracking-widest font-bold text-[#a2abc1]">
                Status
              </th>
              <th className="px-3 py-2.5 text-left text-[0.6875rem] uppercase tracking-widest font-bold text-[#a2abc1]">
                Title
              </th>
              <th className="px-3 py-2.5 text-left text-[0.6875rem] uppercase tracking-widest font-bold text-[#a2abc1]">
                League
              </th>
              <th className="px-3 py-2.5 text-left text-[0.6875rem] uppercase tracking-widest font-bold text-[#a2abc1]">
                Vuln
              </th>
              <th className="px-3 py-2.5 text-left text-[0.6875rem] uppercase tracking-widest font-bold text-[#a2abc1]">
                Urgency
              </th>
              <th className="px-3 py-2.5 text-left text-[0.6875rem] uppercase tracking-widest font-bold text-[#a2abc1]">
                Conf
              </th>
              <th className="px-3 py-2.5 text-left text-[0.6875rem] uppercase tracking-widest font-bold text-[#a2abc1]">
                Contra
              </th>
              <th className="px-3 py-2.5 text-left text-[0.6875rem] uppercase tracking-widest font-bold text-[#a2abc1]">
                Trust
              </th>
              <th className="px-3 py-2.5 text-left text-[0.6875rem] uppercase tracking-widest font-bold text-[#a2abc1]">
                Exposure
              </th>
              <th className="px-3 py-2.5 text-left text-[0.6875rem] uppercase tracking-widest font-bold text-[#a2abc1]">
                Action
              </th>
              <th className="px-3 py-2.5 text-left text-[0.6875rem] uppercase tracking-widest font-bold text-[#a2abc1]">
                Updated
              </th>
              <th className="px-3 py-2.5 text-left text-[0.6875rem] uppercase tracking-widest font-bold text-[#a2abc1]">
                Ops
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr
                key={item.id}
                className="border-b border-[#3f485a]/15 transition-colors hover:bg-[#1d2637] cursor-pointer h-[44px]"
                onClick={() => router.push(`/thesis/${item.id}`)}
              >
                <td className="px-3 py-2.5">
                  <StatusBadge status={item.status} />
                </td>
                <td className="px-3 py-2.5">
                  <Link
                    href={`/thesis/${item.id}`}
                    className="text-sm font-medium text-[#dce5fd] hover:text-[#a4c9ff] transition-colors"
                  >
                    {item.title}
                  </Link>
                </td>
                <td className="px-3 py-2.5">
                  <span className="bg-[#3f485a]/15 px-2 py-0.5 text-xs text-[#a2abc1]">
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
                <td className="px-3 py-2.5 text-xs text-[#a2abc1] whitespace-nowrap">
                  {timeAgo(item.updatedAt)}
                </td>
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="p-1 text-[#6c768a] transition-colors hover:bg-[#3f485a]/15 hover:text-[#a4c9ff]"
                      title="Assign to desk"
                    >
                      <UserPlus className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="p-1 text-[#6c768a] transition-colors hover:bg-[#3f485a]/15 hover:text-[#a4c9ff]"
                      title="View Thesis"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="p-1 text-[#6c768a] transition-colors hover:bg-[#3f485a]/15 hover:text-amber-400"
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
                <td colSpan={12} className="px-3 py-8 text-center text-sm text-[#a2abc1]">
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
