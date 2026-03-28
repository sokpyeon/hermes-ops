import { MetricCard } from '@/components/shared/MetricCard'

interface QueueSummaryStripProps {
  summary: {
    critical: number
    high: number
    unassigned: number
    overdue: number
  }
}

export function QueueSummaryStrip({ summary }: QueueSummaryStripProps) {
  return (
    <div className="grid grid-cols-4 gap-3">
      <MetricCard
        label="Critical"
        value={summary.critical}
        variant="danger"
      />
      <MetricCard
        label="High Priority"
        value={summary.high}
        variant="warning"
      />
      <MetricCard
        label="Unassigned"
        value={summary.unassigned}
        variant="default"
      />
      <MetricCard
        label="Overdue"
        value={summary.overdue}
        variant="danger"
      />
    </div>
  )
}
