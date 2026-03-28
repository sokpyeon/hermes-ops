import { Signal, Source } from '@/lib/types/domain'
import { PanelShell } from '@/components/shared/PanelShell'
import { cn } from '@/lib/utils/cn'

interface SupportingSignalsPanelProps {
  signals: Signal[]
  sources: Source[]
}

const reliabilityColors: Record<string, string> = {
  elite: 'bg-[#2d7ff9]',
  high: 'bg-emerald-400',
  medium: 'bg-yellow-400',
  low: 'bg-red-400',
}

const signalTypeBadgeColor: Record<string, string> = {
  status: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  injury: 'bg-red-500/15 text-red-400 border-red-500/30',
  news: 'bg-slate-500/15 text-slate-400 border-slate-500/30',
  movement: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
  rumor: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  model: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
  internal: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30',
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

export function SupportingSignalsPanel({ signals, sources }: SupportingSignalsPanelProps) {
  if (signals.length === 0) {
    return (
      <PanelShell title="SUPPORTING SIGNALS">
        <p className="text-xs text-[#475569]">No signals available</p>
      </PanelShell>
    )
  }

  return (
    <PanelShell title="SUPPORTING SIGNALS">
      <div className="space-y-2">
        {signals.map((signal) => {
          const source = findSource(sources, signal.sourceId)
          return (
            <div
              key={signal.id}
              className="rounded border border-[#1e293b] bg-[#0d1117] p-3"
            >
              <div className="flex items-center gap-2 flex-wrap">
                {source && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#e2e8f0]">
                    <span
                      className={cn(
                        'inline-block h-1.5 w-1.5 rounded-full',
                        reliabilityColors[source.reliabilityTier] ?? 'bg-gray-400'
                      )}
                    />
                    {source.name}
                  </span>
                )}
                <span
                  className={cn(
                    'inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider',
                    signalTypeBadgeColor[signal.signalType] ?? 'bg-slate-500/15 text-slate-400 border-slate-500/30'
                  )}
                >
                  {signal.signalType}
                </span>
                <span className="inline-flex items-center rounded-full bg-[#1e293b] px-2 py-0.5 text-[10px] font-medium text-[#94a3b8]">
                  Trust {signal.trustScore}
                </span>
                <span className="ml-auto text-[10px] text-[#475569]">
                  {formatTs(signal.timestamp)}
                </span>
              </div>
              <p className="mt-1.5 text-xs font-medium text-[#cbd5e1]">
                {signal.title}
              </p>
              <p className="mt-0.5 text-xs text-[#64748b]">{signal.summary}</p>
            </div>
          )
        })}
      </div>
    </PanelShell>
  )
}
