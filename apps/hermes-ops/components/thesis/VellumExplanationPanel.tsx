import { ThesisDetail, Source } from '@/lib/types/domain'
import { PanelShell } from '@/components/shared/PanelShell'
import { cn } from '@/lib/utils/cn'

interface VellumExplanationPanelProps {
  data: ThesisDetail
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

export function VellumExplanationPanel({ data }: VellumExplanationPanelProps) {
  const supporting = data.evidence.filter((e) => e.stance === 'supports')
  const contradicting = data.evidence.filter((e) => e.stance === 'contradicts')

  return (
    <PanelShell title="VELLUM EXPLANATION">
      {/* Thesis Statement */}
      <div className="pb-3">
        <h4 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
          Thesis Statement
        </h4>
        <p className="text-sm leading-relaxed text-[#94a3b8]">
          {data.cluster.summary}
        </p>
      </div>

      <div className="border-t border-[#1e293b]" />

      {/* Support Stack */}
      <div className="py-3">
        <h4 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
          Support Stack
        </h4>
        {supporting.length === 0 ? (
          <p className="text-xs text-[#475569]">No supporting evidence</p>
        ) : (
          <div className="space-y-2">
            {supporting.map((ev) => {
              const source = findSource(data.sources, ev.sourceId)
              return (
                <div
                  key={ev.id}
                  className="rounded border border-emerald-500/10 bg-emerald-500/5 p-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-emerald-400">
                      {source?.name ?? 'Unknown'}
                    </span>
                    <span className="text-[10px] text-[#475569]">
                      {formatTs(ev.timestamp)}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#1e293b]">
                      <div
                        className="h-full rounded-full bg-emerald-500"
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
      </div>

      <div className="border-t border-[#1e293b]" />

      {/* Contradiction Stack */}
      <div className="py-3">
        <h4 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
          Contradiction Stack
        </h4>
        {contradicting.length === 0 ? (
          <p className="text-xs text-[#475569]">No contradictions detected</p>
        ) : (
          <div className="space-y-2">
            {contradicting.map((ev) => {
              const source = findSource(data.sources, ev.sourceId)
              return (
                <div
                  key={ev.id}
                  className="rounded border border-red-500/10 bg-red-500/5 p-2"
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
      </div>

      <div className="border-t border-[#1e293b]" />

      {/* Trust Rationale */}
      <div className="py-3">
        <h4 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
          Trust Rationale
        </h4>
        <p className="text-sm leading-relaxed text-[#94a3b8]">
          {data.trustSummary}
        </p>
      </div>

      <div className="border-t border-[#1e293b]" />

      {/* What Changes This View */}
      <div className="pt-3">
        <h4 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
          What Changes This View
        </h4>
        <div className="space-y-2">
          <div className="rounded border border-emerald-500/10 bg-emerald-500/5 p-2">
            <span className="text-[10px] font-semibold uppercase text-emerald-400">
              Upgrade trigger
            </span>
            <p className="mt-0.5 text-xs text-[#94a3b8]">
              Official confirmation from additional high-trust source, or
              resolution of remaining contradictions
            </p>
          </div>
          <div className="rounded border border-red-500/10 bg-red-500/5 p-2">
            <span className="text-[10px] font-semibold uppercase text-red-400">
              Downgrade trigger
            </span>
            <p className="mt-0.5 text-xs text-[#94a3b8]">
              Source retraction, conflicting official statement, or evidence of
              recycled narrative
            </p>
          </div>
        </div>
      </div>
    </PanelShell>
  )
}
