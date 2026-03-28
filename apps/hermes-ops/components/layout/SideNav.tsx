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
  { label: 'Radar', href: '/radar', icon: Radar },
  { label: 'Queue', href: '/queue', icon: ListChecks },
  { label: 'Thesis', href: null, icon: BookOpen, disabled: true },
  { label: 'Alerts', href: '/alerts', icon: Bell },
  { label: 'Exposure', href: '/exposure', icon: Network },
  { label: 'Signals', href: '/signals', icon: Radio },
  { label: 'Admin', href: '/admin', icon: Settings },
]

export default function SideNav() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  return (
    <aside
      className={cn(
        'flex flex-col h-screen bg-[#0a0f1a] border-r border-[#1e293b] transition-all duration-200',
        collapsed ? 'w-16' : 'w-[220px]'
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 h-14 border-b border-[#1e293b] shrink-0">
        <div className="flex items-center justify-center w-8 h-8 rounded bg-[#38bdf8]/20 text-[#38bdf8] font-bold text-sm shrink-0">
          H
        </div>
        {!collapsed && (
          <span className="text-sm font-semibold tracking-wider text-[#e2e8f0] uppercase">
            Hermes Ops
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {!collapsed && (
          <p className="px-2 mb-2 text-[10px] font-semibold uppercase tracking-widest text-[#475569]">
            Navigation
          </p>
        )}
        {navItems.map((item) => {
          const isActive = item.href ? pathname.startsWith(item.href) : false
          const Icon = item.icon

          if (item.disabled || !item.href) {
            return (
              <div
                key={item.label}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-md text-sm cursor-not-allowed opacity-40',
                  'text-[#94a3b8]'
                )}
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
                'flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors',
                isActive
                  ? 'text-[#38bdf8] bg-[#38bdf8]/10'
                  : 'text-[#94a3b8] hover:text-[#e2e8f0] hover:bg-[#111827]'
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center justify-center h-10 border-t border-[#1e293b] text-[#94a3b8] hover:text-[#e2e8f0] transition-colors shrink-0"
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>
    </aside>
  )
}
