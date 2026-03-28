import { ThesisCluster } from '@/lib/types/domain'
import { PanelShell } from '@/components/shared/PanelShell'
import { RecommendationBadge } from '@/components/shared/RecommendationBadge'
import { cn } from '@/lib/utils/cn'

interface ActionPanelProps {
  recommendation: ThesisCluster['recommendation']
  clusterId: string
}

type ActionDef = {
  key: ThesisCluster['recommendation']
  label: string
  color: string
  activeColor: string
}

const actions: ActionDef[] = [
  {
    key: 'review_now',
    label: 'Review Now',
    color: 'border-[#ee7d77]/30 text-[#ee7d77] hover:bg-[#ee7d77]/10',
    activeColor: 'bg-[#7f2927] border-[#ee7d77]/50 text-[#ff9993]',
  },
  {
    key: 'monitor',
    label: 'Monitor',
    color: 'border-[#e8a020]/30 text-[#e8a020] hover:bg-[#e8a020]/10',
    activeColor: 'bg-[#e8a020]/20 border-[#e8a020]/50 text-[#e8a020]',
  },
  {
    key: 'reprice',
    label: 'Reprice',
    color: 'border-[#4895EF]/30 text-[#4895EF] hover:bg-[#4895EF]/10',
    activeColor: 'bg-[#0a2a5e] border-[#4895EF]/50 text-[#4895EF]',
  },
  {
    key: 'widen',
    label: 'Widen',
    color: 'border-[#a4c9ff]/30 text-[#a4c9ff] hover:bg-[#a4c9ff]/10',
    activeColor: 'bg-[#a4c9ff]/20 border-[#a4c9ff]/50 text-[#a4c9ff]',
  },
  {
    key: 'limit',
    label: 'Limit',
    color: 'border-[#f97316]/30 text-[#f97316] hover:bg-[#f97316]/10',
    activeColor: 'bg-[#f97316]/20 border-[#f97316]/50 text-[#f97316]',
  },
  {
    key: 'suspend_review',
    label: 'Suspend',
    color: 'border-[#3f485a]/30 text-[#a2abc1] hover:bg-[#1d2637]',
    activeColor: 'bg-[#1d2637] border-[#3f485a]/50 text-[#a2abc1]',
  },
  {
    key: 'escalate',
    label: 'Escalate',
    color: 'border-[#ee7d77]/30 text-[#ee7d77] hover:bg-[#ee7d77]/10',
    activeColor: 'bg-[#7f2927] border-[#ee7d77]/50 text-[#ff9993]',
  },
]

export function ActionPanel({ recommendation, clusterId }: ActionPanelProps) {
  return (
    <PanelShell title="ACTIONS" className="bg-[#18202e] border border-[#a4c9ff]/20">
      <div className="mb-3 flex items-center gap-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#a2abc1]">
          Recommended
        </span>
        <RecommendationBadge recommendation={recommendation} />
      </div>

      <div className="space-y-1.5">
        {actions.map((action) => {
          const isActive = action.key === recommendation
          return (
            <button
              key={action.key}
              onClick={() =>
                console.log(`Action: ${action.key} on cluster ${clusterId}`)
              }
              className={cn(
                'w-full border py-2 text-[0.6875rem] font-bold uppercase tracking-wider transition-colors',
                isActive ? action.activeColor : action.color
              )}
            >
              {action.label}
              {isActive && (
                <span className="ml-2 text-[10px] opacity-60">
                  (recommended)
                </span>
              )}
            </button>
          )
        })}
      </div>
    </PanelShell>
  )
}
