'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { LoadingState } from '@/components/shared/LoadingState'
import { useAlertStore } from '@/lib/store'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type Alert = {
  id: string
  clusterId: string
  type:
    | 'stale_line'
    | 'edge_spike'
    | 'confidence_upgrade'
    | 'contradiction_spike'
    | 'trust_collapse'
    | 'status_change'
    | 'review_sla'
    | 'exposure_threshold'
  severity: 'critical' | 'high' | 'medium' | 'low'
  title: string
  body: string
  isRead: boolean
  createdAt: string
}

type AlertsResponse = { items: Alert[]; unread: number }

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const BASE_TIME = new Date('2026-03-27T12:00:00Z').getTime()

const SEVERITY_COLORS: Record<Alert['severity'], string> = {
  critical: '#e84040',
  high: '#f97316',
  medium: '#2d7ff9',
  low: '#64748b',
}

const SEVERITY_FILTERS = ['All', 'Critical', 'High', 'Medium', 'Low', 'Unread'] as const
type SeverityFilter = (typeof SEVERITY_FILTERS)[number]

const TYPE_FILTERS = [
  { label: 'Trust Collapse', value: 'trust_collapse' },
  { label: 'Contradiction Spike', value: 'contradiction_spike' },
  { label: 'Exposure Threshold', value: 'exposure_threshold' },
  { label: 'Review SLA', value: 'review_sla' },
  { label: 'Stale Line', value: 'stale_line' },
  { label: 'Edge Spike', value: 'edge_spike' },
  { label: 'Status Change', value: 'status_change' },
  { label: 'Confidence Upgrade', value: 'confidence_upgrade' },
] as const

// Cluster-to-league mapping (derived from mock data categories)
const CLUSTER_LEAGUE: Record<string, string> = {
  'cluster-1': 'NBA',
  'cluster-2': 'NBA',
  'cluster-3': 'NBA',
  'cluster-4': 'NBA',
  'cluster-5': 'NBA',
  'cluster-6': 'NFL',
  'cluster-7': 'NFL',
  'cluster-8': 'NFL',
  'cluster-9': 'NFL',
  'cluster-10': 'Macro',
  'cluster-11': 'Politics',
  'cluster-12': 'Politics',
  'cluster-13': 'Politics',
  'cluster-14': 'Macro',
  'cluster-15': 'Macro',
  'cluster-16': 'Macro',
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function timeAgo(dateStr: string): string {
  const diff = BASE_TIME - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60_000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  return `${days}d ago`
}

function severityBorder(severity: Alert['severity']): string {
  const map: Record<Alert['severity'], string> = {
    critical: 'border-l-[#e84040]',
    high: 'border-l-[#f97316]',
    medium: 'border-l-[#2d7ff9]',
    low: 'border-l-[#64748b]',
  }
  return map[severity]
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function AlertsPage() {
  const router = useRouter()
  const { setUnreadCount, markRead, markAllRead, readIds } = useAlertStore()

  const [data, setData] = useState<AlertsResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>('All')
  const [typeFilter, setTypeFilter] = useState<string | null>(null)

  // Fetch alerts
  useEffect(() => {
    fetch('/api/alerts')
      .then((r) => r.json())
      .then((d: AlertsResponse) => {
        setData(d)
        setUnreadCount(d.unread)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [setUnreadCount])

  // Derive effective read state (merge API isRead with client-side readIds)
  const alerts = useMemo(() => {
    if (!data) return []
    return data.items.map((a) => ({
      ...a,
      isRead: a.isRead || readIds.has(a.id),
    }))
  }, [data, readIds])

  // Filtered list
  const filtered = useMemo(() => {
    let list = alerts

    // Severity / Unread filter
    if (severityFilter === 'Unread') {
      list = list.filter((a) => !a.isRead)
    } else if (severityFilter !== 'All') {
      list = list.filter((a) => a.severity === severityFilter.toLowerCase())
    }

    // Type filter
    if (typeFilter) {
      list = list.filter((a) => a.type === typeFilter)
    }

    return list
  }, [alerts, severityFilter, typeFilter])

  // Summary stats
  const stats = useMemo(() => {
    const unread = alerts.filter((a) => !a.isRead).length
    const critical = alerts.filter((a) => a.severity === 'critical').length
    const high = alerts.filter((a) => a.severity === 'high').length

    const byLeague: Record<string, number> = {}
    for (const a of alerts) {
      const league = CLUSTER_LEAGUE[a.clusterId] ?? 'Other'
      byLeague[league] = (byLeague[league] ?? 0) + 1
    }

    return { unread, critical, high, byLeague }
  }, [alerts])

  // Handlers
  function handleClick(alert: Alert) {
    if (!alert.isRead) {
      markRead(alert.id)
    }
    router.push(`/thesis/${alert.clusterId}`)
  }

  function handleMarkAllRead() {
    markAllRead()
  }

  if (loading || !data) return <LoadingState message="Loading alert center..." />

  return (
    <div className="space-y-4 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-[#e2e8f0]">Alert Center</h1>
        <span className="text-xs uppercase tracking-wider text-[#64748b]">
          {alerts.length} alerts
        </span>
      </div>

      {/* Summary bar */}
      <div className="flex items-center gap-4 rounded-md border border-[#1e293b] bg-[#0f172a] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-[#94a3b8]">Unread</span>
          <span className="rounded bg-[#2d7ff9]/20 px-2 py-0.5 text-xs font-bold text-[#2d7ff9]">
            {stats.unread}
          </span>
        </div>
        <div className="h-4 w-px bg-[#1e293b]" />
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-[#94a3b8]">Critical</span>
          <span className="rounded bg-[#e84040]/20 px-2 py-0.5 text-xs font-bold text-[#e84040]">
            {stats.critical}
          </span>
        </div>
        <div className="h-4 w-px bg-[#1e293b]" />
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-[#94a3b8]">High</span>
          <span className="rounded bg-[#f97316]/20 px-2 py-0.5 text-xs font-bold text-[#f97316]">
            {stats.high}
          </span>
        </div>
        <div className="h-4 w-px bg-[#1e293b]" />
        {Object.entries(stats.byLeague)
          .sort(([, a], [, b]) => b - a)
          .map(([league, count]) => (
            <div key={league} className="flex items-center gap-1.5">
              <span className="text-xs text-[#64748b]">{league}</span>
              <span className="text-xs font-mono text-[#94a3b8]">{count}</span>
            </div>
          ))}
      </div>

      {/* Bulk actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleMarkAllRead}
          className="rounded border border-[#1e293b] bg-[#0f172a] px-3 py-1.5 text-xs font-medium text-[#94a3b8] transition-colors hover:border-[#2d7ff9] hover:text-[#e2e8f0]"
        >
          Mark All Read
        </button>
      </div>

      {/* Severity filter rail */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-[10px] font-semibold uppercase tracking-widest text-[#475569]">
          Severity
        </span>
        {SEVERITY_FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setSeverityFilter(f)}
            className={`rounded px-3 py-1 text-xs font-medium transition-colors ${
              severityFilter === f
                ? 'bg-[#2d7ff9] text-white'
                : 'bg-[#1e293b] text-[#94a3b8] hover:text-[#e2e8f0]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Type filter rail */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-[10px] font-semibold uppercase tracking-widest text-[#475569]">
          Type
        </span>
        <button
          onClick={() => setTypeFilter(null)}
          className={`rounded px-3 py-1 text-xs font-medium transition-colors ${
            typeFilter === null
              ? 'bg-[#2d7ff9] text-white'
              : 'bg-[#1e293b] text-[#94a3b8] hover:text-[#e2e8f0]'
          }`}
        >
          All
        </button>
        {TYPE_FILTERS.map((t) => (
          <button
            key={t.value}
            onClick={() => setTypeFilter(typeFilter === t.value ? null : t.value)}
            className={`rounded px-3 py-1 text-xs font-medium transition-colors ${
              typeFilter === t.value
                ? 'bg-[#2d7ff9] text-white'
                : 'bg-[#1e293b] text-[#94a3b8] hover:text-[#e2e8f0]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Alert list */}
      <div className="space-y-1">
        {filtered.length === 0 && (
          <div className="py-12 text-center text-sm text-[#475569]">
            No alerts match the current filters.
          </div>
        )}
        {filtered.map((alert) => (
          <button
            key={alert.id}
            onClick={() => handleClick(alert)}
            className={`flex w-full items-start gap-3 border-l-2 rounded-r-md px-4 py-3 text-left transition-colors hover:bg-[#1e293b]/60 ${severityBorder(alert.severity)} ${
              alert.isRead ? 'bg-[#111827]' : 'bg-[#111d2e]'
            }`}
          >
            {/* Unread dot */}
            <div className="mt-1.5 shrink-0">
              <div
                className={`h-2 w-2 rounded-full ${
                  alert.isRead ? 'bg-[#1e293b]' : 'bg-[#2d7ff9]'
                }`}
              />
            </div>

            {/* Content */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="truncate text-sm font-semibold text-[#e2e8f0]">
                  {alert.title}
                </span>
                {/* Severity badge */}
                <span
                  className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                  style={{
                    color: SEVERITY_COLORS[alert.severity],
                    backgroundColor: `${SEVERITY_COLORS[alert.severity]}20`,
                  }}
                >
                  {alert.severity}
                </span>
              </div>
              <p className="mt-0.5 line-clamp-2 text-xs text-[#94a3b8]">{alert.body}</p>
              <div className="mt-1.5 flex items-center gap-3 text-[11px] text-[#64748b]">
                <span className="font-mono">{alert.clusterId}</span>
                <span className="text-[#1e293b]">|</span>
                <span>{CLUSTER_LEAGUE[alert.clusterId] ?? 'Other'}</span>
                <span className="text-[#1e293b]">|</span>
                <span>{alert.type.replace(/_/g, ' ')}</span>
                <span className="text-[#1e293b]">|</span>
                <span>{timeAgo(alert.createdAt)}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
