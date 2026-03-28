import type { NextRequest } from 'next/server'
import {
  mockClusters,
  mockMarkets,
  mockSignals,
  mockEvidence,
  mockExposure,
  mockAuditRecords,
  mockSources,
  mockThesisDetails,
} from '@/lib/mock/data'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params

  const cluster = mockClusters.find((c) => c.id === id)
  if (!cluster) {
    return Response.json({ error: 'Cluster not found' }, { status: 404 })
  }

  const markets = mockMarkets.filter((m) =>
    cluster.marketIds.includes(m.id),
  )
  const signals = mockSignals.filter((s) =>
    cluster.signalIds.includes(s.id),
  )
  const evidence = mockEvidence.filter((e) => e.clusterId === id)
  const exposure = mockExposure.filter((e) => e.clusterId === id)
  const audit = mockAuditRecords.filter((a) => a.clusterId === id)

  const sourceIds = new Set(signals.map((s) => s.sourceId))
  const sources = mockSources.filter((s) => sourceIds.has(s.id))

  const details = mockThesisDetails[id]

  return Response.json({
    cluster,
    markets,
    signals,
    evidence,
    exposure,
    audit,
    sources,
    recommendationReason: details?.recommendationReason ?? '',
    trustSummary: details?.trustSummary ?? '',
    contradictionSummary: details?.contradictionSummary ?? '',
    timeline: details?.timeline ?? [],
  })
}
