interface ExecutiveSummaryProps {
  summary: string
  recommendationReason: string
}

export function ExecutiveSummary({ summary, recommendationReason }: ExecutiveSummaryProps) {
  return (
    <div className="bg-[#141a25] p-8 border-l-4 border-[#a4c9ff]">
      <h3 className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-[#a2abc1]">
        Executive Summary
      </h3>
      <p className="text-sm leading-relaxed text-[#a2abc1]">{summary}</p>

      <div className="my-3 border-t border-[#3f485a]/15" />

      <div>
        <h4 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#6c768a]">
          Recommendation Rationale
        </h4>
        <p className="text-sm leading-relaxed text-[#a2abc1]">
          {recommendationReason}
        </p>
      </div>
    </div>
  )
}
