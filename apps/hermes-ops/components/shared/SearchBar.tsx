'use client'

import { Search } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface SearchBarProps {
  placeholder?: string
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ placeholder = 'SEARCH...', value, onChange }: SearchBarProps) {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a2abc1]" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          'w-full bg-[#1d2637] border-none py-2 pl-9 pr-3 text-[0.6875rem] font-bold text-[#dce5fd] placeholder-[#6c768a] uppercase',
          'outline-none transition-colors focus:ring-1 focus:ring-[#a4c9ff]'
        )}
      />
    </div>
  )
}
