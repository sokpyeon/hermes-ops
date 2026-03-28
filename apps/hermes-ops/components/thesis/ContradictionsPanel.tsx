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
        <p className="mb-3 text-sm italic text-[#a2abc1]">
          {contradictionSummary}
        </p>
      )}

      {contradictions.length === 0 ? (
        <p className="text-xs text-[#3f485a]">
          No active contradictions detected
        </p>
      ) : (
        <div className="space-y-2">
          {contradictions.map((ev) => {
            const source = findSource(sources, ev.sourceId)
            return (
              <div
                key={ev.id}
                className="border border-[#ee7d77]/15 bg-[#ee7d77]/5 p-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#ee7d77]">
                    {source?.name ?? 'Unknown'}
                  </span>
                  <span className="text-[10px] text-[#3f485a]">
                    {formatTs(ev.timestamp)}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden bg-[#3f485a]/15">
                    <div
                      className="h-full bg-[#ee7d77]"
                      style={{ width: `${Math.min(100, ev.weight)}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-[#6c768a]">
                    {ev.weight}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#a2abc1]">{ev.summary}</p>
              </div>
            )
          })}
        </div>
      )}
    </PanelShell>
  )
}
