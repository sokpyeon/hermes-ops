'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { MetricCard } from '@/components/shared/MetricCard'
import { PanelShell } from '@/components/shared/PanelShell'
import { LoadingState } from '@/components/shared/LoadingState'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type ExposureNode = {
  id: string
  clusterId: string
  marketId: string
  exposureType: 'main' | 'prop' | 'parlay' | 'derivative'
  severity: number
  direction: 'long' | 'short' | 'mixed'
}

type ThesisCluster = {
  id: string
  title: string
  category: string
  vulnerabilityScore: number
  exposureSensitivityScore: number
}

type ExposureSummary = {
  highSensitivity: number
  concentratedClusters: number
  activeWatchMarkets: number
}

type ExposureData = {
  summary: ExposureSummary
  nodes: ExposureNode[]
  clusters: ThesisCluster[]
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const BASE_TIME = new Date('2026-03-27T12:00:00Z').getTime()

function severityColor(score: number): string {
  if (score >= 90) return '#ff1a1a'
  if (score >= 75) return '#e84040'
  if (score >= 60) return '#f97316'
  if (score >= 40) return '#e8a020'
  return '#20c472'
}

const EXPOSURE_TYPE_COLORS: Record<string, string> = {
  main: '#2d7ff9',
  prop: '#a78bfa',
  parlay: '#f97316',
  derivative: '#e84040',
}

type SortDir = 'asc' | 'desc'

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function ExposureMapPage() {
  const router = useRouter()
  const [data, setData] = useState<ExposureData | null>(null)
  const [loading, setLoading] = useState(true)
  const [sortDir, setSortDir] = useState<SortDir>('desc')

  useEffect(() => {
    setLoading(true)
    fetch('/api/exposure')
      .then((r) => r.json())
      .then((d: ExposureData) => {
        setData(d)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  // -- Derived data --------------------------------------------------------

  const clusterMap = useMemo(() => {
    if (!data) return new Map<string, ThesisCluster>()
    const m = new Map<string, ThesisCluster>()
    for (const c of data.clusters) m.set(c.id, c)
    return m
  }, [data])

  const clusterRows = useMemo(() => {
    if (!data) return []
    const groups = new Map<
      string,
      { cluster: ThesisCluster; nodes: ExposureNode[] }
    >()
    for (const node of data.nodes) {
      const existing = groups.get(node.clusterId)
      if (existing) {
        existing.nodes.push(node)
      } else {
        const cluster = clusterMap.get(node.clusterId)
        if (cluster) {
          groups.set(node.clusterId, { cluster, nodes: [node] })
        }
      }
    }

    const rows = Array.from(groups.values()).map(({ cluster, nodes }) => {
      const avgSeverity =
        nodes.reduce((sum, n) => sum + n.severity, 0) / nodes.length
      const exposureTypes = [...new Set(nodes.map((n) => n.exposureType))]
      return { cluster, nodes, avgSeverity, exposureTypes }
    })

    rows.sort((a, b) =>
      sortDir === 'desc'
        ? b.avgSeverity - a.avgSeverity
        : a.avgSeverity - b.avgSeverity
    )
    return rows
  }, [data, clusterMap, sortDir])

  const avgSeverity = useMemo(() => {
    if (!data || data.nodes.length === 0) return 0
    return Math.round(
      data.nodes.reduce((s, n) => s + n.severity, 0) / data.nodes.length
    )
  }, [data])

  const categoryGroups = useMemo(() => {
    if (!data) return new Map<string, typeof clusterRows>()
    const m = new Map<string, typeof clusterRows>()
    for (const row of clusterRows) {
      const cat = row.cluster.category
      const existing = m.get(cat)
      if (existing) existing.push(row)
      else m.set(cat, [row])
    }
    return m
  }, [data, clusterRows])

  const topNodes = useMemo(() => {
    if (!data) return []
    return [...data.nodes].sort((a, b) => b.severity - a.severity).slice(0, 10)
  }, [data])

  // -- Render --------------------------------------------------------------

  if (loading || !data) return <LoadingState message="Loading exposure map..." />

  return (
    <div className="space-y-4 p-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-[#e2e8f0]">Exposure Map</h1>
        <span className="text-xs uppercase tracking-wider text-[#64748b]">
          {data.nodes.length} nodes &middot; {data.clusters.length} clusters
        </span>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-3">
        <MetricCard
          label="High Sensitivity"
          value={data.summary.highSensitivity}
          variant="danger"
          trend={data.summary.highSensitivity > 5 ? 'up' : 'flat'}
          trendLabel="markets"
        />
        <MetricCard
          label="Concentrated Clusters"
          value={data.summary.concentratedClusters}
          variant="warning"
        />
        <MetricCard
          label="Active Watch Markets"
          value={data.summary.activeWatchMarkets}
          variant="default"
        />
        <MetricCard
          label="Avg Severity"
          value={avgSeverity}
          variant={avgSeverity >= 60 ? 'danger' : avgSeverity >= 40 ? 'warning' : 'success'}
        />
      </div>

      {/* Cluster concentration table */}
      <PanelShell
        title="Cluster Concentration"
        headerRight={
          <span className="text-[10px] text-[#64748b]">
            {clusterRows.length} clusters
          </span>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#1e293b] text-[10px] uppercase tracking-wider text-[#64748b]">
                <th className="pb-2 pr-4 font-semibold">Cluster</th>
                <th className="pb-2 pr-4 font-semibold">Category</th>
                <th className="pb-2 pr-4 font-semibold">Markets</th>
                <th className="pb-2 pr-4 font-semibold">Exposure Types</th>
                <th
                  className="cursor-pointer select-none pb-2 pr-4 font-semibold hover:text-[#e2e8f0]"
                  onClick={() => setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'))}
                >
                  Avg Severity {sortDir === 'desc' ? '\u25BC' : '\u25B2'}
                </th>
                <th className="pb-2 font-semibold">Severity</th>
              </tr>
            </thead>
            <tbody>
              {clusterRows.map(({ cluster, nodes, avgSeverity: avg, exposureTypes }) => (
                <tr
                  key={cluster.id}
                  className="cursor-pointer border-b border-[#1e293b]/50 transition-colors hover:bg-[#1e293b]/30"
                  onClick={() => router.push(`/thesis/${cluster.id}`)}
                >
                  <td className="py-2 pr-4 text-[#e2e8f0]">{cluster.title}</td>
                  <td className="py-2 pr-4 text-[#94a3b8]">{cluster.category}</td>
                  <td className="py-2 pr-4 text-[#94a3b8]">{nodes.length}</td>
                  <td className="py-2 pr-4">
                    <div className="flex flex-wrap gap-1">
                      {exposureTypes.map((t) => (
                        <span
                          key={t}
                          className="rounded px-1.5 py-0.5 text-[10px] font-medium"
                          style={{
                            backgroundColor: `${EXPOSURE_TYPE_COLORS[t]}20`,
                            color: EXPOSURE_TYPE_COLORS[t],
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-2 pr-4 font-mono text-xs" style={{ color: severityColor(avg) }}>
                    {avg.toFixed(1)}
                  </td>
                  <td className="py-2">
                    <div className="h-2 w-24 overflow-hidden rounded-full bg-[#1e293b]">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${Math.min(avg, 100)}%`,
                          backgroundColor: severityColor(avg),
                        }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PanelShell>

      {/* Bottom row: Market Family Linkage + High-Sensitivity List */}
      <div className="grid grid-cols-2 gap-4">
        {/* Market family linkage panel */}
        <PanelShell title="Market Family Linkage">
          <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
            {[...categoryGroups.entries()].map(([category, rows]) => (
              <div key={category}>
                <div className="mb-2 flex items-center gap-2">
                  <span className="text-xs font-semibold text-[#e2e8f0]">{category}</span>
                  <span className="rounded bg-[#1e293b] px-1.5 py-0.5 text-[10px] text-[#64748b]">
                    {rows.length}
                  </span>
                </div>
                <div className="space-y-2 pl-2">
                  {rows.map(({ cluster, nodes, exposureTypes }) => (
                    <div key={cluster.id} className="rounded border border-[#1e293b]/60 bg-[#0f172a] p-2">
                      <p className="text-xs font-medium text-[#94a3b8]">{cluster.title}</p>
                      <div className="mt-1 flex flex-wrap items-center gap-1">
                        {nodes.slice(0, 6).map((n) => (
                          <span
                            key={n.id}
                            className="rounded px-1 py-0.5 text-[9px] font-mono"
                            style={{
                              backgroundColor: `${EXPOSURE_TYPE_COLORS[n.exposureType]}15`,
                              color: EXPOSURE_TYPE_COLORS[n.exposureType],
                            }}
                          >
                            {n.marketId}
                          </span>
                        ))}
                        {nodes.length > 6 && (
                          <span className="text-[9px] text-[#64748b]">
                            +{nodes.length - 6} more
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex gap-1">
                        {exposureTypes.map((t) => (
                          <span
                            key={t}
                            className="rounded px-1 py-0.5 text-[9px] font-medium"
                            style={{
                              backgroundColor: `${EXPOSURE_TYPE_COLORS[t]}20`,
                              color: EXPOSURE_TYPE_COLORS[t],
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </PanelShell>

        {/* High-sensitivity list */}
        <PanelShell
          title="High-Sensitivity Nodes"
          headerRight={
            <span className="text-[10px] text-[#64748b]">Top 10</span>
          }
        >
          <div className="space-y-1 max-h-[420px] overflow-y-auto pr-1">
            {topNodes.map((node) => {
              const cluster = clusterMap.get(node.clusterId)
              return (
                <div
                  key={node.id}
                  className="flex items-center gap-3 rounded border border-[#1e293b]/60 bg-[#0f172a] px-3 py-2"
                >
                  {/* Severity indicator bar */}
                  <div
                    className="h-8 w-1 shrink-0 rounded-full"
                    style={{ backgroundColor: severityColor(node.severity) }}
                  />

                  {/* Market / cluster info */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate font-mono text-xs text-[#e2e8f0]">
                        {node.marketId}
                      </span>
                      <span
                        className="rounded px-1.5 py-0.5 text-[9px] font-medium"
                        style={{
                          backgroundColor: `${EXPOSURE_TYPE_COLORS[node.exposureType]}20`,
                          color: EXPOSURE_TYPE_COLORS[node.exposureType],
                        }}
                      >
                        {node.exposureType}
                      </span>
                    </div>
                    {cluster && (
                      <button
                        className="mt-0.5 truncate text-[10px] text-[#64748b] hover:text-[#2d7ff9] transition-colors"
                        onClick={() => router.push(`/thesis/${cluster.id}`)}
                      >
                        {cluster.title}
                      </button>
                    )}
                  </div>

                  {/* Severity badge */}
                  <div
                    className="flex h-7 w-10 shrink-0 items-center justify-center rounded text-xs font-bold"
                    style={{
                      backgroundColor: `${severityColor(node.severity)}20`,
                      color: severityColor(node.severity),
                    }}
                  >
                    {node.severity}
                  </div>
                </div>
              )
            })}
          </div>
        </PanelShell>
      </div>
    </div>
  )
}
