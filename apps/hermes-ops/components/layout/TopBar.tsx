'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Search, Bell, Settings, User } from 'lucide-react'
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
    <header className="flex items-center justify-between px-8 h-16 bg-[#0f131c] border-b border-[#3f485a]/15 shrink-0">
      {/* Left: Title + Live stats */}
      <div className="flex items-center gap-8">
        <span className="text-lg font-bold text-[#a4c9ff] tracking-wider uppercase">
          HERMES OPS
        </span>
        <div className="flex items-center gap-6 text-[0.6875rem] font-medium tracking-wider uppercase text-[#a2abc1]">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#2A9D8F] animate-pulse" />
            Live: 4,200 events/sec
          </span>
          <span>Last Update: 12:44:02</span>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-4">
        {/* Mode badge */}
        <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-[#a4c9ff]/10 text-[#a4c9ff] border border-[#a4c9ff]/20">
          {modeLabels[mode] ?? 'Balanced'}
        </span>

        {/* Alerts */}
        <Link
          href="/alerts"
          className="relative p-1.5 text-[#a2abc1] hover:text-[#a4c9ff] transition-colors"
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center bg-[#ee7d77] px-1 text-[9px] font-bold text-[#490106]">
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </Link>

        {/* Settings */}
        <button className="text-[#a2abc1] hover:text-[#a4c9ff] transition-colors">
          <Settings size={18} />
        </button>

        {/* User avatar */}
        <div className="flex items-center justify-center w-8 h-8 bg-[#004884] text-xs font-bold text-[#b5d2ff]">
          OP
        </div>
      </div>
    </header>
  )
}
