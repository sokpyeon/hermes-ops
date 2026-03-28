'use client'

import { useState, useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { PanelShell } from '@/components/shared/PanelShell'
import { LoadingState } from '@/components/shared/LoadingState'
import { FilterChips } from '@/components/shared/FilterChips'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type Signal = {
  id: string
  sourceId: string
  entityIds: string[]
  marketIds: string[]
  eventId: string
  title: string
  summary: string
  signalType: 'status' | 'injury' | 'news' | 'movement' | 'rumor' | 'model' | 'internal'
  timestamp: string
  noveltyScore: number
  relevanceScore: number
  trustScore: number
}

type Source = {
  id: string
  name: string
  type: 'official' | 'market' | 'news' | 'social' | 'internal' | 'analytics'
  reliabilityTier: 'low' | 'medium' | 'high' | 'elite'
  sourceTrustScore: number
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const BASE_TIME = new Date('2026-03-27T12:00:00Z').getTime()

const TIME_RANGES = [
  { label: '1h', ms: 60 * 60 * 1000 },
  { label: '4h', ms: 4 * 60 * 60 * 1000 },
  { label: '12h', ms: 12 * 60 * 60 * 1000 },
  { label: '24h', ms: 24 * 60 * 60 * 1000 },
  { label: 'All', ms: Infinity },
] as const

const SOURCE_TYPE_COLORS: Record<Source['type'], string> = {
  official: '#20c472',
  market: '#a4c9ff',
  news: '#e8a020',
  social: '#f97316',
  internal: '#a855f7',
  analytics: '#06b6d4',
}

const SIGNAL_TYPE_COLORS: Record<Signal['signalType'], string> = {
  status: '#a4c9ff',
  injury: '#ee7d77',
  news: '#e8a020',
  movement: '#a855f7',
  rumor: '#f97316',
  model: '#06b6d4',
  internal: '#20c472',
}

const SOURCE_TYPE_OPTIONS = Object.keys(SOURCE_TYPE_COLORS).map((k) => ({
  label: k.charAt(0).toUpperCase() + k.slice(1),
  value: k,
}))

const SIGNAL_TYPE_OPTIONS = Object.keys(SIGNAL_TYPE_COLORS).map((k) => ({
  label: k.charAt(0).toUpperCase() + k.slice(1),
  value: k,
}))

const TIER_ORDER = ['elite', 'high', 'medium', 'low'] as const

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function relativeTime(timestamp: string): string {
  const diff = BASE_TIME - new Date(timestamp).getTime()
  const mins = Math.round(diff / 60_000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  const remainMins = mins % 60
  if (hrs < 24) return remainMins > 0 ? `${hrs}h ${remainMins}m ago` : `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

function trustColor(score: number): string {
  if (score >= 75) return '#20c472'
  if (score >= 60) return '#a4c9ff'
  if (score >= 40) return '#e8a020'
  return '#ee7d77'
}

function eventIdToClusterId(eventId: string): string {
  const num = eventId.replace('event-', '')
  return `cluster-${num}`
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function LiveIndicator({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-2">
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#20c472] opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 animate-pulse rounded-full bg-[#20c472]" />
      </span>
      <span className="text-xs font-semibold uppercase tracking-wider text-[#20c472]">LIVE</span>
      <span className="text-xs text-[#a2abc1]">{count} signals</span>
      <span className="text-[10px] text-[#6c768a]">Updated 2m ago</span>
    </div>
  )
}

function TimeRangeFilter({
  selected,
  onChange,
}: {
  selected: string
  onChange: (v: string) => void
}) {
  return (
    <div className="flex gap-1">
      {TIME_RANGES.map((r) => (
        <button
          key={r.label}
          onClick={() => onChange(r.label)}
          className={`px-2.5 py-1 text-xs font-medium transition-colors ${
            selected === r.label
              ? 'bg-[#a4c9ff]/20 text-[#a4c9ff]'
              : 'text-[#6c768a] hover:bg-[#1d2637]'
          }`}
        >
          {r.label}
        </button>
      ))}
    </div>
  )
}

function SourceTrustWidget({
  signals,
  sources,
}: {
  signals: Signal[]
  sources: Source[]
}) {
  const sourceMap = useMemo(() => {
    const m = new Map<string, Source>()
    for (const s of sources) m.set(s.id, s)
    return m
  }, [sources])

  // Distribution by source type
  const typeStats = useMemo(() => {
    const stats: Record<string, { count: number; totalTrust: number }> = {}
    for (const key of Object.keys(SOURCE_TYPE_COLORS)) {
      stats[key] = { count: 0, totalTrust: 0 }
    }
    for (const sig of signals) {
      const src = sourceMap.get(sig.sourceId)
      if (!src) continue
      stats[src.type].count += 1
      stats[src.type].totalTrust += sig.trustScore
    }
    return stats
  }, [signals, sourceMap])

  const maxCount = Math.max(1, ...Object.values(typeStats).map((s) => s.count))

  // Tier breakdown from unique sources present in signals
  const tierCounts = useMemo(() => {
    const seenSources = new Set<string>()
    for (const sig of signals) seenSources.add(sig.sourceId)
    const counts: Record<string, number> = { elite: 0, high: 0, medium: 0, low: 0 }
    for (const srcId of seenSources) {
      const src = sourceMap.get(srcId)
      if (src) counts[src.reliabilityTier] += 1
    }
    return counts
  }, [signals, sourceMap])

  return (
    <div className="flex w-[280px] shrink-0 flex-col gap-4">
      <PanelShell title="Source Distribution">
        <div className="space-y-2.5">
          {Object.entries(SOURCE_TYPE_COLORS).map(([type, color]) => {
            const stat = typeStats[type]
            const avg = stat.count > 0 ? Math.round(stat.totalTrust / stat.count) : 0
            const pct = (stat.count / maxCount) * 100
            return (
              <div key={type} className="space-y-1">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-medium uppercase tracking-wider text-[#a2abc1]">
                    {type}
                  </span>
                  <span className="text-[#6c768a]">
                    {stat.count} sig{stat.count !== 1 ? 's' : ''} / avg trust {avg}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden bg-[#3f485a]">
                  <div
                    className="h-full transition-all"
                    style={{ width: `${pct}%`, backgroundColor: color }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </PanelShell>

      <PanelShell title="Trust Tiers">
        <div className="grid grid-cols-2 gap-2">
          {TIER_ORDER.map((tier) => {
            const tierColors: Record<string, string> = {
              elite: '#20c472',
              high: '#a4c9ff',
              medium: '#e8a020',
              low: '#ee7d77',
            }
            return (
              <div
                key={tier}
                className="flex items-center justify-between border border-[#3f485a]/15 bg-[#0b0e14] px-2.5 py-1.5"
              >
                <span
                  className="text-[10px] font-semibold uppercase tracking-wider"
                  style={{ color: tierColors[tier] }}
                >
                  {tier}
                </span>
                <span className="text-xs font-semibold text-[#dce5fd]">{tierCounts[tier]}</span>
              </div>
            )
          })}
        </div>
      </PanelShell>
    </div>
  )
}

function SignalTable({
  signals,
  sourceMap,
}: {
  signals: Signal[]
  sourceMap: Map<string, Source>
}) {
  const router = useRouter()

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs">
        <thead>
          <tr className="border-b border-[#3f485a]/15 bg-[#0f131c] text-[10px] font-semibold uppercase tracking-wider text-[#a2abc1]">
            <th className="whitespace-nowrap px-3 py-2">Time</th>
            <th className="whitespace-nowrap px-3 py-2">Source</th>
            <th className="whitespace-nowrap px-3 py-2">Type</th>
            <th className="px-3 py-2">Signal</th>
            <th className="whitespace-nowrap px-3 py-2">Trust</th>
            <th className="whitespace-nowrap px-3 py-2">Novelty</th>
            <th className="whitespace-nowrap px-3 py-2">Cluster</th>
          </tr>
        </thead>
        <tbody className="bg-[#141a25]">
          {signals.map((sig) => {
            const src = sourceMap.get(sig.sourceId)
            const clusterId = eventIdToClusterId(sig.eventId)
            return (
              <tr
                key={sig.id}
                className="cursor-pointer border-b border-[#3f485a]/15 transition-colors hover:bg-[#1d2637]"
              >
                <td className="whitespace-nowrap px-3 py-2 text-[#a2abc1]">
                  {relativeTime(sig.timestamp)}
                </td>
                <td className="whitespace-nowrap px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[#dce5fd]">{src?.name ?? sig.sourceId}</span>
                    {src && (
                      <span
                        className="px-1.5 py-0.5 text-[9px] font-medium"
                        style={{
                          backgroundColor: `${SOURCE_TYPE_COLORS[src.type]}20`,
                          color: SOURCE_TYPE_COLORS[src.type],
                        }}
                      >
                        {src.type}
                      </span>
                    )}
                  </div>
                </td>
                <td className="whitespace-nowrap px-3 py-2">
                  <span
                    className="px-2 py-0.5 text-[10px] font-semibold"
                    style={{
                      backgroundColor: `${SIGNAL_TYPE_COLORS[sig.signalType]}20`,
                      color: SIGNAL_TYPE_COLORS[sig.signalType],
                    }}
                  >
                    {sig.signalType}
                  </span>
                </td>
                <td className="max-w-[300px] truncate px-3 py-2 text-[#dce5fd]">{sig.title}</td>
                <td className="whitespace-nowrap px-3 py-2">
                  <span
                    className="inline-flex items-center px-2 py-0.5 text-[10px] font-semibold"
                    style={{
                      backgroundColor: `${trustColor(sig.trustScore)}20`,
                      color: trustColor(sig.trustScore),
                    }}
                  >
                    {sig.trustScore}
                  </span>
                </td>
                <td className="whitespace-nowrap px-3 py-2 text-[#a2abc1]">{sig.noveltyScore}</td>
                <td className="whitespace-nowrap px-3 py-2">
                  <button
                    onClick={() => router.push(`/thesis/${clusterId}`)}
                    className="text-[#a4c9ff] hover:underline"
                  >
                    {clusterId}
                  </button>
                </td>
              </tr>
            )
          })}
          {signals.length === 0 && (
            <tr>
              <td colSpan={7} className="px-3 py-8 text-center text-[#6c768a]">
                No signals match current filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

function RecentClustersWidget({ signals }: { signals: Signal[] }) {
  const clusters = useMemo(() => {
    const eventMap = new Map<string, { eventId: string; title: string; count: number; avgTrust: number; avgNovelty: number }>()
    for (const sig of signals) {
      const existing = eventMap.get(sig.eventId)
      if (existing) {
        existing.count += 1
        existing.avgTrust += sig.trustScore
        existing.avgNovelty += sig.noveltyScore
      } else {
        eventMap.set(sig.eventId, {
          eventId: sig.eventId,
          title: sig.title,
          count: 1,
          avgTrust: sig.trustScore,
          avgNovelty: sig.noveltyScore,
        })
      }
    }
    return Array.from(eventMap.values())
      .map((c) => ({
        ...c,
        clusterId: eventIdToClusterId(c.eventId),
        avgTrust: Math.round(c.avgTrust / c.count),
        avgNovelty: Math.round(c.avgNovelty / c.count),
      }))
      .slice(0, 5)
  }, [signals])

  const router = useRouter()

  return (
    <PanelShell title="Recent Clusters">
      <div className="space-y-2">
        {clusters.map((c) => (
          <button
            key={c.clusterId}
            onClick={() => router.push(`/thesis/${c.clusterId}`)}
            className="flex w-full items-center justify-between border border-[#3f485a]/15 bg-[#0b0e14] px-3 py-2 text-left transition-colors hover:border-[#3f485a]"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs text-[#dce5fd]">{c.title}</p>
              <p className="mt-0.5 text-[10px] text-[#6c768a]">
                {c.clusterId} -- {c.count} signal{c.count !== 1 ? 's' : ''}
              </p>
            </div>
            <div className="ml-3 flex shrink-0 gap-1.5">
              <span
                className="px-2 py-0.5 text-[10px] font-semibold"
                style={{
                  backgroundColor: `${trustColor(c.avgTrust)}20`,
                  color: trustColor(c.avgTrust),
                }}
              >
                trust {c.avgTrust}
              </span>
              <span className="bg-[#a855f7]/20 px-2 py-0.5 text-[10px] font-semibold text-[#a855f7]">
                novelty {c.avgNovelty}
              </span>
            </div>
          </button>
        ))}
        {clusters.length === 0 && (
          <p className="py-4 text-center text-xs text-[#6c768a]">No clusters yet.</p>
        )}
      </div>
    </PanelShell>
  )
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function SignalsPage() {
  const [data, setData] = useState<{ items: Signal[]; sources: Source[] } | null>(null)
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('All')
  const [sourceTypeFilter, setSourceTypeFilter] = useState<string[]>([])
  const [signalTypeFilter, setSignalTypeFilter] = useState<string[]>([])

  useEffect(() => {
    fetch('/api/signals')
      .then((r) => r.json())
      .then((d) => {
        setData(d)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const sourceMap = useMemo(() => {
    if (!data) return new Map<string, Source>()
    const m = new Map<string, Source>()
    for (const s of data.sources) m.set(s.id, s)
    return m
  }, [data])

  const filteredSignals = useMemo(() => {
    if (!data) return []
    let items = data.items

    // Time range filter
    const range = TIME_RANGES.find((r) => r.label === timeRange)
    if (range && range.ms !== Infinity) {
      const cutoff = BASE_TIME - range.ms
      items = items.filter((s) => new Date(s.timestamp).getTime() >= cutoff)
    }

    // Source type filter
    if (sourceTypeFilter.length > 0) {
      items = items.filter((s) => {
        const src = sourceMap.get(s.sourceId)
        return src && sourceTypeFilter.includes(src.type)
      })
    }

    // Signal type filter
    if (signalTypeFilter.length > 0) {
      items = items.filter((s) => signalTypeFilter.includes(s.signalType))
    }

    return items
  }, [data, timeRange, sourceTypeFilter, signalTypeFilter, sourceMap])

  if (loading || !data) return <LoadingState message="Loading signal monitor..." />

  return (
    <div className="space-y-4 p-6">
      {/* Top status bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-medium tracking-tight text-[#dce5fd] uppercase">Signal Monitor</h1>
          <LiveIndicator count={filteredSignals.length} />
        </div>
        <TimeRangeFilter selected={timeRange} onChange={setTimeRange} />
      </div>

      {/* Filter bar */}
      <PanelShell>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6c768a]">
              Source
            </span>
            <FilterChips
              options={SOURCE_TYPE_OPTIONS}
              selected={sourceTypeFilter}
              onChange={setSourceTypeFilter}
            />
          </div>
          <div className="h-4 w-px bg-[#3f485a]/15" />
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6c768a]">
              Signal
            </span>
            <FilterChips
              options={SIGNAL_TYPE_OPTIONS}
              selected={signalTypeFilter}
              onChange={setSignalTypeFilter}
            />
          </div>
        </div>
      </PanelShell>

      {/* 2-column layout: main table + source trust sidebar */}
      <div className="flex gap-4">
        {/* Main signal table */}
        <div className="min-w-0 flex-1">
          <PanelShell title="Live Signal Feed">
            <SignalTable signals={filteredSignals} sourceMap={sourceMap} />
          </PanelShell>
        </div>

        {/* Source trust widget (right side) */}
        <SourceTrustWidget signals={filteredSignals} sources={data.sources} />
      </div>

      {/* Recently formed clusters */}
      <RecentClustersWidget signals={filteredSignals} />
    </div>
  )
}
