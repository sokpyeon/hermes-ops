'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Search, Bell } from 'lucide-react'
import { useAdminStore } from '@/lib/store'
import { useAlertStore } from '@/lib/store'

const modeLabels: Record<string, string> = {
  conservative: 'Conservative',
  balanced: 'Balanced',
  aggressive: 'Aggressive',
  live_trading: 'Live Trading',
  research: 'Research',
}

export default function TopBar() {
  const mode = useAdminStore((s) => s.mode)
  const unreadCount = useAlertStore((s) => s.unreadCount)
  const setUnreadCount = useAlertStore((s) => s.setUnreadCount)

  // Fetch unread count on mount
  useEffect(() => {
    fetch('/api/alerts')
      .then((r) => r.json())
      .then((d) => {
        if (typeof d.unread === 'number') setUnreadCount(d.unread)
      })
      .catch(() => {})
  }, [setUnreadCount])

  return (
    <header className="flex items-center justify-between px-4 h-14 bg-[#111827] border-b border-[#1e293b] shrink-0">
      {/* Search */}
      <div className="relative w-80">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[#475569]"
        />
        <input
          type="text"
          placeholder="Search markets, events, signals..."
          className="w-full h-9 pl-9 pr-3 rounded-md bg-[#0a0f1a] border border-[#1e293b] text-sm text-[#e2e8f0] placeholder-[#475569] focus:outline-none focus:border-[#2d7ff9]/50 transition-colors"
        />
      </div>

      {/* Right section */}
      <div className="flex items-center gap-4">
        {/* Mode badge */}
        <span className="px-2.5 py-1 rounded text-[10px] font-semibold uppercase tracking-wider bg-[#2d7ff9]/10 text-[#2d7ff9] border border-[#2d7ff9]/20">
          {modeLabels[mode] ?? 'Balanced'}
        </span>

        {/* Alerts */}
        <Link
          href="/alerts"
          className="relative p-1.5 rounded-md text-[#94a3b8] hover:text-[#e2e8f0] hover:bg-[#1e293b] transition-colors"
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#e84040] px-1 text-[9px] font-bold text-white">
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </Link>

        {/* System status */}
        <div className="flex items-center gap-1.5 text-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-medium text-emerald-400 uppercase tracking-wider">
            Live
          </span>
        </div>

        {/* User avatar */}
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#1e293b] text-xs font-semibold text-[#94a3b8] border border-[#334155]">
          OP
        </div>
      </div>
    </header>
  )
}
