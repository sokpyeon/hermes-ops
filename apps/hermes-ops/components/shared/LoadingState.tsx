interface LoadingStateProps {
  message?: string
}

export function LoadingState({ message }: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="h-6 w-6 animate-spin border-2 border-[#3f485a] border-t-[#a4c9ff]" />
      {message && (
        <p className="mt-3 text-[0.6875rem] font-bold uppercase tracking-widest text-[#a2abc1]">{message}</p>
      )}
    </div>
  )
}
