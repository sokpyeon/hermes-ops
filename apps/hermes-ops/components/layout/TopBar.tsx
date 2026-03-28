'use client'

import { Search, Bell } from 'lucide-react'

export default function TopBar() {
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
          className="w-full h-9 pl-9 pr-3 rounded-md bg-[#0a0f1a] border border-[#1e293b] text-sm text-[#e2e8f0] placeholder-[#475569] focus:outline-none focus:border-[#38bdf8]/50 transition-colors"
        />
      </div>

      {/* Right section */}
      <div className="flex items-center gap-4">
        {/* Mode badge */}
        <span className="px-2.5 py-1 rounded text-[10px] font-semibold uppercase tracking-wider bg-[#38bdf8]/10 text-[#38bdf8] border border-[#38bdf8]/20">
          Balanced
        </span>

        {/* Alerts */}
        <button className="relative p-1.5 rounded-md text-[#94a3b8] hover:text-[#e2e8f0] hover:bg-[#1e293b] transition-colors">
          <Bell size={18} />
          <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-red-500" />
        </button>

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
