import { cn } from '@/lib/utils/cn'
import type { ReactNode } from 'react'

interface PanelShellProps {
  title?: string
  children: ReactNode
  className?: string
  headerRight?: ReactNode
}

export function PanelShell({ title, children, className, headerRight }: PanelShellProps) {
  return (
    <div className={cn('rounded-lg border border-[#1e293b] bg-[#111827] p-4', className)}>
      {(title || headerRight) && (
        <div className="mb-3 flex items-center justify-between">
          {title && (
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
              {title}
            </h3>
          )}
          {headerRight && <div>{headerRight}</div>}
        </div>
      )}
      {children}
    </div>
  )
}
