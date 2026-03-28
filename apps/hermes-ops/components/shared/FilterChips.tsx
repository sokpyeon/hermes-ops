'use client'

import { cn } from '@/lib/utils/cn'

interface FilterChipsProps {
  options: { label: string; value: string }[]
  selected: string[]
  onChange: (values: string[]) => void
}

export function FilterChips({ options, selected, onChange }: FilterChipsProps) {
  function toggle(value: string) {
    if (selected.includes(value)) {
      onChange(selected.filter((v) => v !== value))
    } else {
      onChange([...selected, value])
    }
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((option) => {
        const isActive = selected.includes(option.value)
        return (
          <button
            key={option.value}
            onClick={() => toggle(option.value)}
            className={cn(
              'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
              isActive
                ? 'border-[#2d7ff9]/40 bg-[#2d7ff9]/15 text-[#2d7ff9]'
                : 'border-[#1e293b] bg-[#0a0f1a] text-[#64748b] hover:border-[#334155] hover:text-[#94a3b8]'
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
