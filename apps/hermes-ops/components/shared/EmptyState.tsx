import { Inbox, type LucideIcon } from 'lucide-react'

interface EmptyStateProps {
  title: string
  description?: string
  icon?: LucideIcon
}

export function EmptyState({ title, description, icon: Icon = Inbox }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <Icon className="mb-3 h-10 w-10 text-[#3f485a]" />
      <p className="text-sm font-medium text-[#a2abc1]">{title}</p>
      {description && (
        <p className="mt-1 max-w-xs text-xs text-[#6c768a]">{description}</p>
      )}
    </div>
  )
}
