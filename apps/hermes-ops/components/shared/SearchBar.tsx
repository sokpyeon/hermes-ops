'use client'

import { Search } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface SearchBarProps {
  placeholder?: string
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ placeholder = 'Search...', value, onChange }: SearchBarProps) {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748b]" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          'w-full rounded-lg border border-[#1e293b] bg-[#0a0f1a] py-2 pl-9 pr-3 text-sm text-white placeholder-[#475569]',
          'outline-none transition-colors focus:border-[#38bdf8]'
        )}
      />
    </div>
  )
}
