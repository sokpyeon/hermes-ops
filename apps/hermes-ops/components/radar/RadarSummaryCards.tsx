import { ThesisCluster } from '@/lib/types/domain'
import { MetricCard } from '@/components/shared/MetricCard'

interface RadarSummaryCardsProps {
  items: ThesisCluster[]
}

export function RadarSummaryCards({ items }: RadarSummaryCardsProps) {
  const reviewNowCount = items.filter((i) => i.status === 'review_now').length
  const highSensitivityCount = items.filter((i) => i.exposureSensitivityScore >= 70).length
  const trustCollapseCount = items.filter((i) => i.trustScore < 40).length
  const contradictionSpikeCount = items.filter((i) => i.contradictionScore >= 65).length

  const avgQueueAge =
    items.length > 0
      ? Math.round(
          items.reduce((sum, i) => {
            const ms = Date.now() - new Date(i.createdAt).getTime()
            return sum + ms / 3600000
          }, 0) / items.length
        )
      : 0

  return (
    <div className="grid grid-cols-5 gap-3">
      <MetricCard label="Review Now" value={reviewNowCount} variant="danger" />
      <MetricCard label="High Sensitivity" value={highSensitivityCount} variant="warning" />
      <MetricCard label="Trust Collapse" value={trustCollapseCount} variant="danger" />
      <MetricCard label="Contradiction Spikes" value={contradictionSpikeCount} variant="warning" />
      <MetricCard label="Avg Queue Age" value={`${avgQueueAge}h`} variant="default" />
    </div>
  )
}
