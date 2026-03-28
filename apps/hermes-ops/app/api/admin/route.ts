import { mockSources } from '@/lib/mock/data'

export async function GET() {
  return Response.json({
    thresholds: {
      vulnerabilityReviewNow: 75,
      vulnerabilityMonitor: 55,
      urgencyEscalate: 85,
      contradictionFlag: 60,
      trustMinimum: 40,
      fragilityWarning: 70,
      exposureLimit: 80,
    },
    mode: 'balanced' as const,
    sourceWeights: mockSources.map((s) => ({
      sourceId: s.id,
      name: s.name,
      weight: s.sourceTrustScore / 100,
      enabled: true,
    })),
  })
}
