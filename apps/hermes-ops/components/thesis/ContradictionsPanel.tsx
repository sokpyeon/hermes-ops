import { EvidenceItem, Source } from '@/lib/types/domain'
import { PanelShell } from '@/components/shared/PanelShell'

interface ContradictionsPanelProps {
  evidence: EvidenceItem[]
  sources: Source[]
  contradictionSummary: string
}

function findSource(sources: Source[], sourceId: string): Source | undefined {
  return sources.find((s) => s.id === sourceId)
}

function formatTs(ts: string): string {
  return new Date(ts).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function ContradictionsPanel({
  evidence,
  sources,
  contradictionSummary,
}: ContradictionsPanelProps) {
  const contradictions = evidence.filter((e) => e.stance === 'contradicts')

  return (
    <PanelShell title="CONTRADICTIONS & RISKS">
      {contradictionSummary && (
        <p className="mb-3 text-sm italic text-[#94a3b8]">
          {contradictionSummary}
        </p>
      )}

      {contradictions.length === 0 ? (
        <p className="text-xs text-[#475569]">
          No active contradictions detected
        </p>
      ) : (
        <div className="space-y-2">
          {contradictions.map((ev) => {
            const source = findSource(sources, ev.sourceId)
            return (
              <div
                key={ev.id}
                className="rounded border border-red-500/15 bg-red-500/5 p-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-red-400">
                    {source?.name ?? 'Unknown'}
                  </span>
                  <span className="text-[10px] text-[#475569]">
                    {formatTs(ev.timestamp)}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#1e293b]">
                    <div
                      className="h-full rounded-full bg-red-500"
                      style={{ width: `${Math.min(100, ev.weight)}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-[#64748b]">
                    {ev.weight}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#94a3b8]">{ev.summary}</p>
              </div>
            )
          })}
        </div>
      )}
    </PanelShell>
  )
}
