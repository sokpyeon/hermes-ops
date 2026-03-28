'use client'

import { useState, useCallback } from 'react'
import { FilterChips } from '@/components/shared/FilterChips'
import { SearchBar } from '@/components/shared/SearchBar'

interface RadarFiltersProps {
  filters: {
    leagues?: string[]
    statuses?: string[]
  }
  params: Record<string, string>
  onChange: (params: Record<string, string>) => void
}

const sortOptions = [
  { label: 'Vulnerability', value: 'vulnerability' },
  { label: 'Urgency', value: 'urgency' },
  { label: 'Contradiction', value: 'contradiction' },
  { label: 'Trust', value: 'trust' },
  { label: 'Exposure', value: 'exposure' },
  { label: 'Updated', value: 'updated' },
]

const recommendationOptions = [
  { label: 'Review Now', value: 'review_now' },
  { label: 'Monitor', value: 'monitor' },
  { label: 'Reprice', value: 'reprice' },
  { label: 'Widen', value: 'widen' },
  { label: 'Limit', value: 'limit' },
  { label: 'Suspend', value: 'suspend_review' },
  { label: 'Escalate', value: 'escalate' },
  { label: 'No Action', value: 'no_action' },
]

export function RadarFilters({ filters, params, onChange }: RadarFiltersProps) {
  const [search, setSearch] = useState('')

  const leagueOptions = (filters.leagues ?? []).map((l) => ({ label: l, value: l }))
  const statusOptions = (filters.statuses ?? []).map((s) => ({
    label: s.replace(/_/g, ' ').toUpperCase(),
    value: s,
  }))

  const selectedLeagues = params.league ? params.league.split(',') : []
  const selectedStatuses = params.status ? params.status.split(',') : []
  const selectedRecs = params.recommendation ? params.recommendation.split(',') : []
  const currentSort = params.sort ?? 'vulnerability'

  const update = useCallback(
    (key: string, value: string) => {
      const next = { ...params }
      if (value) {
        next[key] = value
      } else {
        delete next[key]
      }
      onChange(next)
    },
    [params, onChange]
  )

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        {leagueOptions.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
              League
            </span>
            <FilterChips
              options={leagueOptions}
              selected={selectedLeagues}
              onChange={(vals) => update('league', vals.join(','))}
            />
          </div>
        )}

        {statusOptions.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
              Status
            </span>
            <FilterChips
              options={statusOptions}
              selected={selectedStatuses}
              onChange={(vals) => update('status', vals.join(','))}
            />
          </div>
        )}

        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
            Action
          </span>
          <FilterChips
            options={recommendationOptions}
            selected={selectedRecs}
            onChange={(vals) => update('recommendation', vals.join(','))}
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#64748b]">
            Sort
          </span>
          <select
            value={currentSort}
            onChange={(e) => update('sort', e.target.value)}
            className="rounded-lg border border-[#1e293b] bg-[#0a0f1a] px-3 py-1.5 text-xs text-white outline-none transition-colors focus:border-[#38bdf8]"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="max-w-sm">
        <SearchBar
          placeholder="Search clusters..."
          value={search}
          onChange={(val) => {
            setSearch(val)
            update('q', val)
          }}
        />
      </div>
    </div>
  )
}
