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
    <div className="flex flex-wrap gap-1">
      {options.map((option) => {
        const isActive = selected.includes(option.value)
        return (
          <button
            key={option.value}
            onClick={() => toggle(option.value)}
            className={cn(
              'px-3 py-1 text-[0.625rem] font-bold uppercase tracking-wider transition-colors',
              isActive
                ? 'bg-[#1d2637] text-[#a4c9ff]'
                : 'text-[#a2abc1] hover:bg-[#1d2637]'
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
