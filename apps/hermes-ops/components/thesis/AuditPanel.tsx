import { AuditRecord } from '@/lib/types/domain'
import { PanelShell } from '@/components/shared/PanelShell'
import { cn } from '@/lib/utils/cn'

interface AuditPanelProps {
  audit: AuditRecord[]
}

const engineColors: Record<string, string> = {
  mercury: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  meteor: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
  comet: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
  nebula: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30',
  pulsar: 'bg-red-500/15 text-red-400 border-red-500/30',
  quasar: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
  aurora: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
  heimdall: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
}

function formatTs(ts: string): string {
  return new Date(ts).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function truncateHash(hash: string): string {
  if (hash.length <= 12) return hash
  return `${hash.slice(0, 6)}...${hash.slice(-4)}`
}

export function AuditPanel({ audit }: AuditPanelProps) {
  // Group by engine
  const grouped = audit.reduce<Record<string, AuditRecord[]>>((acc, record) => {
    const key = record.engine
    if (!acc[key]) acc[key] = []
    acc[key].push(record)
    return acc
  }, {})

  const engines = Object.keys(grouped).sort()

  if (engines.length === 0) {
    return (
      <PanelShell title="ENGINE AUDIT TRAIL">
        <p className="text-xs text-[#475569]">No audit records</p>
      </PanelShell>
    )
  }

  return (
    <PanelShell title="ENGINE AUDIT TRAIL">
      <div className="space-y-3">
        {engines.map((engine) => (
          <div key={engine}>
            <span
              className={cn(
                'mb-1.5 inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider',
                engineColors[engine] ?? 'bg-slate-500/15 text-slate-400 border-slate-500/30'
              )}
            >
              {engine}
            </span>
            <div className="space-y-1.5">
              {grouped[engine].map((record) => (
                <div
                  key={record.id}
                  className="rounded border border-[#1e293b] bg-[#0d1117] p-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#e2e8f0]">
                      {record.action}
                    </span>
                    <span className="text-[10px] text-[#475569]">
                      {formatTs(record.timestamp)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#64748b]">
                    {record.reason}
                  </p>
                  <span className="mt-0.5 inline-block font-mono text-[10px] text-[#475569]">
                    {truncateHash(record.traceHash)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </PanelShell>
  )
}
