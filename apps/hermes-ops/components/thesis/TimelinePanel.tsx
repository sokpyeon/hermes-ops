import { TimelineEvent } from '@/lib/types/domain'
import { PanelShell } from '@/components/shared/PanelShell'
import { cn } from '@/lib/utils/cn'

interface TimelinePanelProps {
  timeline: TimelineEvent[]
}

const kindColors: Record<TimelineEvent['kind'], string> = {
  signal: 'bg-[#a4c9ff]',
  market_move: 'bg-[#20c472]',
  cluster: 'bg-purple-500',
  alert: 'bg-[#ee7d77]',
  action: 'bg-[#e8a020]',
}

const kindBorderColors: Record<TimelineEvent['kind'], string> = {
  signal: 'border-[#a4c9ff]/30',
  market_move: 'border-[#20c472]/30',
  cluster: 'border-purple-500/30',
  alert: 'border-[#ee7d77]/30',
  action: 'border-[#e8a020]/30',
}

function formatTs(ts: string): string {
  return new Date(ts).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function TimelinePanel({ timeline }: TimelinePanelProps) {
  const sorted = [...timeline].sort(
    (a, b) => new Date(b.ts).getTime() - new Date(a.ts).getTime()
  )

  if (sorted.length === 0) {
    return (
      <PanelShell title="TIMELINE">
        <p className="text-xs text-[#3f485a]">No timeline events</p>
      </PanelShell>
    )
  }

  return (
    <PanelShell title="TIMELINE">
      <div className="relative space-y-0">
        {sorted.map((event, idx) => (
          <div key={`${event.ts}-${idx}`} className="relative flex gap-3 pb-4 last:pb-0">
            {/* Vertical line */}
            {idx < sorted.length - 1 && (
              <div className="absolute left-[5px] top-3 h-full w-px bg-[#3f485a]/15" />
            )}

            {/* Dot */}
            <div className="relative z-10 mt-1 flex-shrink-0">
              <div
                className={cn(
                  'h-[11px] w-[11px] rounded-full border-2 bg-[#141a25]',
                  kindBorderColors[event.kind]
                )}
              >
                <div
                  className={cn(
                    'absolute left-[3px] top-[3px] h-[5px] w-[5px] rounded-full',
                    kindColors[event.kind]
                  )}
                />
              </div>
            </div>

            {/* Content */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-[#dce5fd]">
                  {event.label}
                </span>
                <span className="text-[10px] text-[#3f485a]">
                  {formatTs(event.ts)}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#6c768a]">{event.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </PanelShell>
  )
}
