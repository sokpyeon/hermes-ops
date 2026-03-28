import { ThesisCluster } from '@/lib/types/domain'
import { ScoreBadge } from '@/components/shared/ScoreBadge'
import {
  vulnerabilityLabel,
  confidenceLabel,
  contradictionLabel,
  trustLabel,
  exposureLabel,
  fragilityLabel,
} from '@/lib/utils/labels'

interface MetricStripProps {
  cluster: ThesisCluster
}

export function MetricStrip({ cluster }: MetricStripProps) {
  const metrics: { label: string; value: number; sub: string; variant: 'vulnerability' | 'urgency' | 'confidence' | 'contradiction' | 'trust' | 'exposure' | 'fragility' }[] = [
    { label: 'Vulnerability', value: cluster.vulnerabilityScore, sub: vulnerabilityLabel(cluster.vulnerabilityScore), variant: 'vulnerability' },
    { label: 'Urgency', value: cluster.urgencyScore, sub: vulnerabilityLabel(cluster.urgencyScore), variant: 'urgency' },
    { label: 'Confidence', value: cluster.confidenceScore, sub: confidenceLabel(cluster.confidenceScore), variant: 'confidence' },
    { label: 'Contradiction', value: cluster.contradictionScore, sub: contradictionLabel(cluster.contradictionScore), variant: 'contradiction' },
    { label: 'Trust', value: cluster.trustScore, sub: trustLabel(cluster.trustScore), variant: 'trust' },
    { label: 'Exposure', value: cluster.exposureSensitivityScore, sub: exposureLabel(cluster.exposureSensitivityScore), variant: 'exposure' },
    { label: 'Fragility', value: cluster.fragilityScore, sub: fragilityLabel(cluster.fragilityScore), variant: 'fragility' },
  ]

  return (
    <div className="grid grid-cols-7 gap-2">
      {metrics.map((m) => (
        <div
          key={m.variant}
          className="flex flex-col items-center gap-1 rounded-lg border border-[#1e293b] bg-[#111827] px-2 py-3"
        >
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
            {m.label}
          </span>
          <ScoreBadge label={m.sub} value={m.value} variant={m.variant} />
        </div>
      ))}
    </div>
  )
}
