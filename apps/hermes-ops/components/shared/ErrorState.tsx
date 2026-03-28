'use client'

import { AlertCircle } from 'lucide-react'

interface ErrorStateProps {
  message: string
  onRetry?: () => void
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <AlertCircle className="mb-3 h-10 w-10 text-[#ee7d77]/60" />
      <p className="text-sm font-medium text-[#ee7d77]">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 border border-[#ee7d77]/30 bg-[#7f2927]/20 px-4 py-1.5 text-[0.6875rem] font-bold uppercase text-[#ff9993] transition-colors hover:bg-[#7f2927]/40"
        >
          Retry
        </button>
      )}
    </div>
  )
}
