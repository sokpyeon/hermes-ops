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
    color: 'border-red-500/30 text-red-400 hover:bg-red-500/10',
    activeColor: 'bg-red-500/20 border-red-500/50 text-red-300',
  },
  {
    key: 'monitor',
    label: 'Monitor',
    color: 'border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10',
    activeColor: 'bg-yellow-500/20 border-yellow-500/50 text-yellow-300',
  },
  {
    key: 'reprice',
    label: 'Reprice',
    color: 'border-blue-500/30 text-blue-400 hover:bg-blue-500/10',
    activeColor: 'bg-blue-500/20 border-blue-500/50 text-blue-300',
  },
  {
    key: 'widen',
    label: 'Widen',
    color: 'border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10',
    activeColor: 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300',
  },
  {
    key: 'limit',
    label: 'Limit',
    color: 'border-orange-500/30 text-orange-400 hover:bg-orange-500/10',
    activeColor: 'bg-orange-500/20 border-orange-500/50 text-orange-300',
  },
  {
    key: 'suspend_review',
    label: 'Suspend',
    color: 'border-slate-500/30 text-slate-400 hover:bg-slate-500/10',
    activeColor: 'bg-slate-500/20 border-slate-500/50 text-slate-300',
  },
  {
    key: 'escalate',
    label: 'Escalate',
    color: 'border-rose-500/30 text-rose-400 hover:bg-rose-500/10',
    activeColor: 'bg-rose-500/20 border-rose-500/50 text-rose-300',
  },
]

export function ActionPanel({ recommendation, clusterId }: ActionPanelProps) {
  return (
    <PanelShell title="ACTIONS">
      <div className="mb-3 flex items-center gap-2">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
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
                'w-full rounded-md border py-2 text-sm font-medium transition-colors',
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
