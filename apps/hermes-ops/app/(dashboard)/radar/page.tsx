'use client'

import { useState, useEffect } from 'react'
import { ThesisCluster } from '@/lib/types/domain'
import { RadarSummaryCards } from '@/components/radar/RadarSummaryCards'
import { RadarFilters } from '@/components/radar/RadarFilters'
import { MarketRadarTable } from '@/components/radar/MarketRadarTable'
import { LoadingState } from '@/components/shared/LoadingState'

export default function RadarPage() {
  const [data, setData] = useState<{ items: ThesisCluster[]; filters: any } | null>(null)
  const [loading, setLoading] = useState(true)
  const [filterParams, setFilterParams] = useState<Record<string, string>>({})

  useEffect(() => {
    setLoading(true)
    fetch('/api/feed?' + new URLSearchParams(filterParams))
      .then((r) => r.json())
      .then((d) => {
        setData(d)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [filterParams])

  if (loading || !data) return <LoadingState message="Loading market radar..." />

  return (
    <div className="space-y-4 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black tracking-tight uppercase text-[#dce5fd]">Market Radar</h1>
        <span className="text-[0.6875rem] uppercase tracking-[0.1em] text-[#a2abc1] font-medium">
          {data.items.length} clusters
        </span>
      </div>
      <RadarSummaryCards items={data.items} />
      <RadarFilters filters={data.filters} params={filterParams} onChange={setFilterParams} />
      <MarketRadarTable items={data.items} />
    </div>
  )
}
