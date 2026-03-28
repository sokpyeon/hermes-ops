import { ExposureNode, Market } from '@/lib/types/domain'
import { PanelShell } from '@/components/shared/PanelShell'
import { cn } from '@/lib/utils/cn'

interface ExposureImpactPanelProps {
  exposure: ExposureNode[]
  markets: Market[]
}

function findMarket(markets: Market[], marketId: string): Market | undefined {
  return markets.find((m) => m.id === marketId)
}

function severityColor(severity: number): string {
  if (severity > 70) return 'bg-red-500'
  if (severity > 40) return 'bg-orange-500'
  if (severity > 20) return 'bg-yellow-500'
  return 'bg-emerald-500'
}

function severityTextColor(severity: number): string {
  if (severity > 70) return 'text-red-400'
  if (severity > 40) return 'text-orange-400'
  if (severity > 20) return 'text-yellow-400'
  return 'text-emerald-400'
}

export function ExposureImpactPanel({ exposure, markets }: ExposureImpactPanelProps) {
  if (exposure.length === 0) {
    return (
      <PanelShell title="EXPOSURE IMPACT">
        <p className="text-xs text-[#475569]">No exposure data available</p>
      </PanelShell>
    )
  }

  return (
    <PanelShell title="EXPOSURE IMPACT">
      <div className="space-y-3">
        {exposure.map((node) => {
          const market = findMarket(markets, node.marketId)
          return (
            <div key={node.id} className="space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {market && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#94a3b8]">
                      {market.sportsbook}
                    </span>
                  )}
                  <span className="inline-flex items-center rounded-full bg-[#1e293b] px-1.5 py-0.5 text-[10px] text-[#64748b]">
                    {node.exposureType}
                  </span>
                  {market && (
                    <span className="text-[10px] text-[#475569]">
                      {market.marketType}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase text-[#64748b]">
                    {node.direction}
                  </span>
                  <span className={cn('text-xs font-semibold', severityTextColor(node.severity))}>
                    {node.severity}
                  </span>
                </div>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1e293b]">
                <div
                  className={cn('h-full rounded-full transition-all', severityColor(node.severity))}
                  style={{ width: `${Math.min(100, node.severity)}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </PanelShell>
  )
}
