import { Source, EvidenceItem } from '@/lib/types/domain'
import { PanelShell } from '@/components/shared/PanelShell'
import { TrustIndicator } from '@/components/shared/TrustIndicator'
import { trustLabel } from '@/lib/utils/labels'
import { cn } from '@/lib/utils/cn'

interface TrustPanelProps {
  trustScore: number
  trustSummary: string
  sources: Source[]
  evidence: EvidenceItem[]
}

const sourceTypeColors: Record<string, string> = {
  official: 'bg-[#a4c9ff]/15 text-[#a4c9ff] border-[#a4c9ff]/30',
  market: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
  news: 'bg-slate-500/15 text-slate-400 border-slate-500/30',
  social: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  internal: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30',
  analytics: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
}

export function TrustPanel({ trustScore, trustSummary, sources, evidence }: TrustPanelProps) {
  const uniqueTypes = [...new Set(sources.map((s) => s.type))]
  const supporting = evidence.filter((e) => e.stance === 'supports').length
  const contradicting = evidence.filter((e) => e.stance === 'contradicts').length

  return (
    <PanelShell title="TRUST ASSESSMENT">
      {/* Large trust score */}
      <div className="mb-3 flex items-center gap-3">
        <span className="text-3xl font-bold text-[#dce5fd]">{trustScore}</span>
        <div className="flex-1">
          <TrustIndicator score={trustScore} size="md" />
        </div>
      </div>

      <p className="mb-3 text-sm leading-relaxed text-[#a2abc1]">
        {trustSummary}
      </p>

      <div className="border-t border-[#3f485a]/15 pt-3">
        {/* Source Diversity */}
        <h4 className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#6c768a]">
          Source Diversity
        </h4>
        <div className="mb-3 flex flex-wrap gap-1">
          {uniqueTypes.map((type) => (
            <span
              key={type}
              className={cn(
                'inline-flex items-center border px-2 py-0.5 text-[10px] font-medium uppercase',
                sourceTypeColors[type] ?? 'bg-slate-500/15 text-slate-400 border-slate-500/30'
              )}
            >
              {type}
            </span>
          ))}
        </div>

        {/* Evidence Sufficiency */}
        <h4 className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#6c768a]">
          Evidence Sufficiency
        </h4>
        <div className="flex items-center gap-3">
          <span className="text-xs text-[#20c472]">
            {supporting} supporting
          </span>
          <span className="text-xs text-[#ee7d77]">
            {contradicting} contradicting
          </span>
          <span className="text-xs text-[#3f485a]">
            {evidence.length - supporting - contradicting} neutral
          </span>
        </div>
      </div>
    </PanelShell>
  )
}
