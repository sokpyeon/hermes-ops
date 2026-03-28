'use client'

import { useState, useEffect } from 'react'
import { QueueSummaryStrip } from '@/components/queue/QueueSummaryStrip'
import { ReviewQueueTable } from '@/components/queue/ReviewQueueTable'
import { QueueContextDrawer } from '@/components/queue/QueueContextDrawer'
import { LoadingState } from '@/components/shared/LoadingState'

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

type QueueData = {
  items: QueueItem[]
  summary: { critical: number; high: number; unassigned: number; overdue: number }
}

export default function QueuePage() {
  const [data, setData] = useState<QueueData | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/queue')
      .then(r => r.json())
      .then(d => {
        setData(d)
        setLoading(false)
      })
  }, [])

  if (loading || !data) return <LoadingState message="Loading review queue..." />

  const selectedItem = data.items.find(i => i.id === selectedId)

  return (
    <div className="flex h-full">
      <div className={`flex-1 space-y-4 p-6 ${selectedId ? 'pr-0' : ''}`}>
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-medium tracking-tight text-[#dce5fd] uppercase">Review Queue</h1>
          <span className="text-[0.6875rem] font-bold uppercase tracking-widest text-[#a2abc1]">
            {data.items.length} items
          </span>
        </div>
        <QueueSummaryStrip summary={data.summary} />
        <ReviewQueueTable
          items={data.items}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </div>
      {selectedItem && (
        <QueueContextDrawer
          item={selectedItem}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  )
}
