import { Signal, Source } from '@/lib/types/domain'
import { PanelShell } from '@/components/shared/PanelShell'
import { cn } from '@/lib/utils/cn'

interface SupportingSignalsPanelProps {
  signals: Signal[]
  sources: Source[]
}

const reliabilityColors: Record<string, string> = {
  elite: 'bg-[#a4c9ff]',
  high: 'bg-[#2A9D8F]',
  medium: 'bg-[#e8a020]',
  low: 'bg-[#ee7d77]',
}

const signalTypeBadgeColor: Record<string, string> = {
  status: 'bg-[#0a2a5e] text-[#4895EF]',
  injury: 'bg-[#7f2927] text-[#ff9993]',
  news: 'bg-[#1d2637] text-[#a2abc1]',
  movement: 'bg-[#a855f7]/15 text-[#a855f7]',
  rumor: 'bg-[#e8a020]/15 text-[#e8a020]',
  model: 'bg-[#06b6d4]/15 text-[#06b6d4]',
  internal: 'bg-[#003a2a] text-[#20c472]',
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
        <p className="text-xs text-[#3f485a]">No signals available</p>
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
              className="border border-[#3f485a]/15 bg-[#0b0e14] p-3"
            >
              <div className="flex items-center gap-2 flex-wrap">
                {source && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#dce5fd]">
                    <span
                      className={cn(
                        'inline-block h-1.5 w-1.5 rounded-full',
                        reliabilityColors[source.reliabilityTier] ?? 'bg-[#6c768a]'
                      )}
                    />
                    {source.name}
                  </span>
                )}
                <span
                  className={cn(
                    'inline-flex items-center px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider',
                    signalTypeBadgeColor[signal.signalType] ?? 'bg-[#1d2637] text-[#a2abc1]'
                  )}
                >
                  {signal.signalType}
                </span>
                <span className="inline-flex items-center bg-[#1d2637] px-2 py-0.5 text-[10px] font-medium text-[#a2abc1]">
                  Trust {signal.trustScore}
                </span>
                <span className="ml-auto text-[10px] text-[#3f485a]">
                  {formatTs(signal.timestamp)}
                </span>
              </div>
              <p className="mt-1.5 text-xs font-bold text-[#dce5fd]">
                {signal.title}
              </p>
              <p className="mt-0.5 text-xs text-[#6c768a]">{signal.summary}</p>
            </div>
          )
        })}
      </div>
    </PanelShell>
  )
}
