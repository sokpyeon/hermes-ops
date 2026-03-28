'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Radar,
  ListChecks,
  BookOpen,
  Bell,
  Network,
  Radio,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils/cn'

type NavItem = {
  label: string
  href: string | null
  icon: typeof Radar
  disabled?: boolean
}

const navItems: NavItem[] = [
  { label: 'Market Radar', href: '/radar', icon: Radar },
  { label: 'Review Queue', href: '/queue', icon: ListChecks },
  { label: 'Thesis', href: '/thesis', icon: BookOpen },
  { label: 'Alert Center', href: '/alerts', icon: Bell },
  { label: 'Exposure Map', href: '/exposure', icon: Network },
  { label: 'Signal Monitor', href: '/signals', icon: Radio },
  { label: 'Admin', href: '/admin', icon: Settings },
]

export default function SideNav() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  return (
    <aside
      className={cn(
        'flex flex-col h-screen bg-[#0f131c] transition-all duration-200',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="px-6 py-6 mb-4 shrink-0">
        <div className="text-xl font-black tracking-tighter text-[#a4c9ff] uppercase">
          {collapsed ? 'H' : 'HERMES OPS'}
        </div>
        {!collapsed && (
          <div className="text-[0.6875rem] font-medium tracking-tight uppercase text-[#a2abc1]">
            Operational Intel
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = item.href ? pathname.startsWith(item.href) : false
          const Icon = item.icon

          if (item.disabled || !item.href) {
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 px-6 py-3 text-[#a2abc1] opacity-40 cursor-not-allowed text-[0.6875rem] font-medium tracking-tight uppercase"
                title={collapsed ? item.label : undefined}
              >
                <Icon size={18} className="shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </div>
            )
          }

          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-6 py-3 text-[0.6875rem] font-medium tracking-tight uppercase transition-colors duration-150',
                isActive
                  ? 'bg-[#1d2637] text-[#a4c9ff] border-l-2 border-[#a4c9ff]'
                  : 'text-[#a2abc1] hover:bg-[#141a25]'
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Bottom status */}
      <div className="px-6 py-4 mt-auto shrink-0">
        <div className="flex items-center gap-3 p-3 bg-[#141a25] border border-[#3f485a]/15">
          <div className="w-8 h-8 bg-[#004884] flex items-center justify-center text-[#b5d2ff] font-bold text-xs shrink-0">
            H
          </div>
          {!collapsed && (
            <div>
              <div className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#dce5fd]">
                System Active
              </div>
              <div className="text-[0.625rem] text-[#2A9D8F]">ENCRYPTED NODE 04</div>
            </div>
          )}
        </div>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center justify-center h-10 border-t border-[#3f485a]/15 text-[#a2abc1] hover:text-[#dce5fd] transition-colors shrink-0"
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>
    </aside>
  )
}
