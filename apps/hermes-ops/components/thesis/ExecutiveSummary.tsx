import { PanelShell } from '@/components/shared/PanelShell'

interface ExecutiveSummaryProps {
  summary: string
  recommendationReason: string
}

export function ExecutiveSummary({ summary, recommendationReason }: ExecutiveSummaryProps) {
  return (
    <PanelShell title="EXECUTIVE SUMMARY">
      <p className="text-sm leading-relaxed text-[#94a3b8]">{summary}</p>

      <div className="my-3 border-t border-[#1e293b]" />

      <div>
        <h4 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
          Recommendation Rationale
        </h4>
        <p className="text-sm leading-relaxed text-[#94a3b8]">
          {recommendationReason}
        </p>
      </div>
    </PanelShell>
  )
}
