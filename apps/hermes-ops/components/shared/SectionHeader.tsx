import type { ReactNode } from 'react'

interface SectionHeaderProps {
  title: string
  action?: ReactNode
}

export function SectionHeader({ title, action }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-[0.6875rem] font-bold uppercase tracking-widest text-[#a2abc1]">{title}</h2>
      {action && <div>{action}</div>}
    </div>
  )
}
