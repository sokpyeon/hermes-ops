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
  if (severity > 70) return 'bg-[#ee7d77]'
  if (severity > 40) return 'bg-orange-500'
  if (severity > 20) return 'bg-[#e8a020]'
  return 'bg-[#20c472]'
}

function severityTextColor(severity: number): string {
  if (severity > 70) return 'text-[#ee7d77]'
  if (severity > 40) return 'text-orange-400'
  if (severity > 20) return 'text-[#e8a020]'
  return 'text-[#20c472]'
}

export function ExposureImpactPanel({ exposure, markets }: ExposureImpactPanelProps) {
  if (exposure.length === 0) {
    return (
      <PanelShell title="EXPOSURE IMPACT">
        <p className="text-xs text-[#3f485a]">No exposure data available</p>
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
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#a2abc1]">
                      {market.sportsbook}
                    </span>
                  )}
                  <span className="inline-flex items-center rounded-full bg-[#3f485a]/15 px-1.5 py-0.5 text-[10px] text-[#6c768a]">
                    {node.exposureType}
                  </span>
                  {market && (
                    <span className="text-[10px] text-[#3f485a]">
                      {market.marketType}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase text-[#6c768a]">
                    {node.direction}
                  </span>
                  <span className={cn('text-xs font-semibold', severityTextColor(node.severity))}>
                    {node.severity}
                  </span>
                </div>
              </div>
              <div className="h-1.5 w-full overflow-hidden bg-[#3f485a]/15">
                <div
                  className={cn('h-full transition-all', severityColor(node.severity))}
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
