import { cn } from '@/lib/utils/cn'

interface LoadingStateProps {
  message?: string
}

export function LoadingState({ message }: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#1e293b] border-t-[#38bdf8]" />
      {message && (
        <p className="mt-3 text-xs text-[#64748b]">{message}</p>
      )}
    </div>
  )
}
