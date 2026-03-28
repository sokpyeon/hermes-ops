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
    <div className={cn('bg-[#141a25] border border-[#3f485a]/15 p-4', className)}>
      {(title || headerRight) && (
        <div className="mb-3 flex items-center justify-between">
          {title && (
            <h3 className="text-[0.6875rem] font-bold uppercase tracking-widest text-[#a2abc1]">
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
