'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { ThesisDetail } from '@/lib/types/domain'
import { ThesisHeader } from '@/components/thesis/ThesisHeader'
import { MetricStrip } from '@/components/thesis/MetricStrip'
import { ExecutiveSummary } from '@/components/thesis/ExecutiveSummary'
import { VellumExplanationPanel } from '@/components/thesis/VellumExplanationPanel'
import { SupportingSignalsPanel } from '@/components/thesis/SupportingSignalsPanel'
import { ContradictionsPanel } from '@/components/thesis/ContradictionsPanel'
import { ExposureImpactPanel } from '@/components/thesis/ExposureImpactPanel'
import { TimelinePanel } from '@/components/thesis/TimelinePanel'
import { TrustPanel } from '@/components/thesis/TrustPanel'
import { AuditPanel } from '@/components/thesis/AuditPanel'
import { ActionPanel } from '@/components/thesis/ActionPanel'
import { LoadingState } from '@/components/shared/LoadingState'

export default function ThesisPage() {
  const params = useParams<{ id: string }>()
  const id = params.id
  const [data, setData] = useState<ThesisDetail | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/thesis/${id}`)
      .then((r) => r.json())
      .then((d) => {
        setData(d)
        setLoading(false)
      })
  }, [id])

  if (loading || !data) return <LoadingState message="Loading thesis..." />

  return (
    <div className="space-y-4 p-6 max-w-[1600px] bg-[#0b0e14] min-h-screen">
      <ThesisHeader cluster={data.cluster} />
      <MetricStrip cluster={data.cluster} />
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 space-y-4">
          <ExecutiveSummary
            summary={data.cluster.summary}
            recommendationReason={data.recommendationReason}
          />
          <VellumExplanationPanel data={data} />
          <SupportingSignalsPanel
            signals={data.signals}
            sources={data.sources}
          />
          <ContradictionsPanel
            evidence={data.evidence}
            sources={data.sources}
            contradictionSummary={data.contradictionSummary}
          />
          <TimelinePanel timeline={data.timeline} />
        </div>
        <div className="space-y-4">
          <ActionPanel
            recommendation={data.cluster.recommendation}
            clusterId={data.cluster.id}
          />
          <TrustPanel
            trustScore={data.cluster.trustScore}
            trustSummary={data.trustSummary}
            sources={data.sources}
            evidence={data.evidence}
          />
          <ExposureImpactPanel
            exposure={data.exposure}
            markets={data.markets}
          />
          <AuditPanel audit={data.audit} />
        </div>
      </div>
    </div>
  )
}
