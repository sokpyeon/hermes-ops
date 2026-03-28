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
        <h4 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#6c768a]">
          Thesis Statement
        </h4>
        <p className="text-sm leading-relaxed text-[#a2abc1]">
          {data.cluster.summary}
        </p>
      </div>

      <div className="border-t border-[#3f485a]/15" />

      {/* Support Stack */}
      <div className="py-3">
        <h4 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#6c768a]">
          Support Stack
        </h4>
        {supporting.length === 0 ? (
          <p className="text-xs text-[#3f485a]">No supporting evidence</p>
        ) : (
          <div className="space-y-2">
            {supporting.map((ev) => {
              const source = findSource(data.sources, ev.sourceId)
              return (
                <div
                  key={ev.id}
                  className="bg-[#141a25] hover:bg-[#18202e] border border-[#20c472]/10 p-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#20c472]">
                      {source?.name ?? 'Unknown'}
                    </span>
                    <span className="text-[10px] text-[#3f485a]">
                      {formatTs(ev.timestamp)}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden bg-[#3f485a]/15">
                      <div
                        className="h-full bg-[#20c472]"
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
      </div>

      <div className="border-t border-[#3f485a]/15" />

      {/* Contradiction Stack */}
      <div className="py-3">
        <h4 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#6c768a]">
          Contradiction Stack
        </h4>
        {contradicting.length === 0 ? (
          <p className="text-xs text-[#3f485a]">No contradictions detected</p>
        ) : (
          <div className="space-y-2">
            {contradicting.map((ev) => {
              const source = findSource(data.sources, ev.sourceId)
              return (
                <div
                  key={ev.id}
                  className="bg-[#141a25] hover:bg-[#18202e] border border-[#ee7d77]/10 p-2"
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
      </div>

      <div className="border-t border-[#3f485a]/15" />

      {/* Trust Rationale */}
      <div className="py-3">
        <h4 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#6c768a]">
          Trust Rationale
        </h4>
        <p className="text-sm leading-relaxed text-[#a2abc1]">
          {data.trustSummary}
        </p>
      </div>

      <div className="border-t border-[#3f485a]/15" />

      {/* What Changes This View */}
      <div className="pt-3">
        <h4 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#6c768a]">
          What Changes This View
        </h4>
        <div className="space-y-2">
          <div className="border border-[#20c472]/10 bg-[#20c472]/5 p-2">
            <span className="text-[10px] font-semibold uppercase text-[#20c472]">
              Upgrade trigger
            </span>
            <p className="mt-0.5 text-xs text-[#a2abc1]">
              Official confirmation from additional high-trust source, or
              resolution of remaining contradictions
            </p>
          </div>
          <div className="border border-[#ee7d77]/10 bg-[#ee7d77]/5 p-2">
            <span className="text-[10px] font-semibold uppercase text-[#ee7d77]">
              Downgrade trigger
            </span>
            <p className="mt-0.5 text-xs text-[#a2abc1]">
              Source retraction, conflicting official statement, or evidence of
              recycled narrative
            </p>
          </div>
        </div>
      </div>
    </PanelShell>
  )
}
