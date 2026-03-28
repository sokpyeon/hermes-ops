'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAdminStore, type ModePreset, type AdminThresholds } from '@/lib/store'
import { PanelShell } from '@/components/shared/PanelShell'
import { LoadingState } from '@/components/shared/LoadingState'

// ---------------------------------------------------------------------------
// Mode preset metadata
// ---------------------------------------------------------------------------

const modeCards: {
  key: ModePreset
  title: string
  description: string
  icon: string
}[] = [
  {
    key: 'conservative',
    title: 'Conservative',
    description: 'High confidence, minimal risk',
    icon: '\u{1F6E1}',
  },
  {
    key: 'balanced',
    title: 'Balanced',
    description: 'Default operator mode',
    icon: '\u{2696}',
  },
  {
    key: 'aggressive',
    title: 'Aggressive',
    description: 'Lower thresholds, faster action',
    icon: '\u{26A1}',
  },
  {
    key: 'live_trading',
    title: 'Live Trading Focus',
    description: 'Optimized for live events',
    icon: '\u{1F4C8}',
  },
  {
    key: 'research',
    title: 'Research',
    description: 'Wide thresholds, exploration',
    icon: '\u{1F52C}',
  },
]

// ---------------------------------------------------------------------------
// Semantic label helpers
// ---------------------------------------------------------------------------

function vulnerabilityLabel(v: number) {
  if (v >= 90) return 'Critical'
  if (v >= 75) return 'High Risk'
  if (v >= 60) return 'Vulnerable'
  if (v >= 40) return 'Watch'
  return 'Stable'
}

function confidenceLabel(v: number) {
  if (v >= 80) return 'High'
  if (v >= 60) return 'Medium-High'
  if (v >= 40) return 'Medium'
  return 'Low'
}

function contradictionLabel(v: number) {
  if (v >= 75) return 'Severe'
  if (v >= 50) return 'High'
  if (v >= 25) return 'Moderate'
  return 'Low'
}

function trustLabel(v: number) {
  if (v >= 80) return 'High Integrity'
  if (v >= 60) return 'Strong'
  if (v >= 40) return 'Limited'
  return 'Weak'
}

const thresholdMeta: {
  key: keyof AdminThresholds
  label: string
  semantic: (v: number) => string
}[] = [
  { key: 'vulnerabilityThreshold', label: 'Vulnerability Threshold', semantic: vulnerabilityLabel },
  { key: 'confidenceMinimum', label: 'Confidence Minimum', semantic: confidenceLabel },
  {
    key: 'contradictionAlertThreshold',
    label: 'Contradiction Alert Threshold',
    semantic: contradictionLabel,
  },
  { key: 'trustMinimum', label: 'Trust Minimum', semantic: trustLabel },
]

// ---------------------------------------------------------------------------
// Page component
// ---------------------------------------------------------------------------

export default function AdminPage() {
  const [loading, setLoading] = useState(true)
  const [saveFlash, setSaveFlash] = useState(false)

  const mode = useAdminStore((s) => s.mode)
  const thresholds = useAdminStore((s) => s.thresholds)
  const sourceWeights = useAdminStore((s) => s.sourceWeights)
  const saved = useAdminStore((s) => s.saved)
  const setMode = useAdminStore((s) => s.setMode)
  const setThreshold = useAdminStore((s) => s.setThreshold)
  const setSourceWeight = useAdminStore((s) => s.setSourceWeight)
  const setSourceWeights = useAdminStore((s) => s.setSourceWeights)
  const save = useAdminStore((s) => s.save)

  // Fetch initial config
  useEffect(() => {
    fetch('/api/admin')
      .then((r) => r.json())
      .then((data) => {
        if (data.mode) setMode(data.mode as ModePreset)
        if (data.sourceWeights) {
          setSourceWeights(
            data.sourceWeights.map(
              (sw: { sourceId: string; name: string; weight: number; enabled: boolean }) => ({
                ...sw,
                type: 'unknown',
              }),
            ),
          )
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
    // Run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Handle save with flash feedback
  const handleSave = useCallback(() => {
    save()
    setSaveFlash(true)
    const timer = setTimeout(() => setSaveFlash(false), 2000)
    return () => clearTimeout(timer)
  }, [save])

  if (loading) return <LoadingState message="Loading admin configuration..." />

  const totalWeight = sourceWeights.reduce((sum, sw) => sum + sw.weight, 0)

  return (
    <div className="space-y-6 p-6">
      {/* Page header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#dce5fd] uppercase">Admin Configuration</h1>
          <p className="text-[#a2abc1] text-sm mt-1 uppercase tracking-widest">
            Manage operational mode, thresholds, and source weights
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="px-4 py-2 text-xs font-bold uppercase tracking-widest border border-[#3f485a26] text-[#a2abc1] hover:text-[#dce5fd] hover:border-[#3f485a] transition-colors"
          >
            Export Logs
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 text-xs font-bold uppercase tracking-widest bg-[#a4c9ff] text-[#004179] hover:bg-[#a4c9ff]/90 transition-colors"
          >
            Apply Changes
          </button>
        </div>
      </div>

      {/* ----------------------------------------------------------------- */}
      {/* 1. Mode Preset Selector                                           */}
      {/* ----------------------------------------------------------------- */}
      <PanelShell title="Mode Preset">
        <div className="grid grid-cols-5 gap-3">
          {modeCards.map((card) => {
            const active = mode === card.key
            return (
              <button
                key={card.key}
                type="button"
                onClick={() => setMode(card.key)}
                className={`p-5 text-left transition-all border-l-2 ${
                  active
                    ? 'bg-[#1d2637] border-[#4895EF] ring-1 ring-[#4895EF] cursor-pointer'
                    : 'bg-[#141a25] border-[#3f485a] hover:bg-[#18202e] cursor-pointer'
                }`}
              >
                <div className="mb-2 text-2xl">{card.icon}</div>
                <div className="text-sm font-medium text-[#dce5fd]">{card.title}</div>
                <div className="mt-1 text-xs text-[#a2abc1]">{card.description}</div>
              </button>
            )
          })}
        </div>
      </PanelShell>

      {/* ----------------------------------------------------------------- */}
      {/* 2. Threshold Controls                                             */}
      {/* ----------------------------------------------------------------- */}
      <PanelShell title="Threshold Controls">
        <div className="grid grid-cols-2 gap-6">
          {thresholdMeta.map((t) => {
            const value = thresholds[t.key]
            return (
              <div key={t.key} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#dce5fd]">{t.label}</span>
                  <span className="text-sm font-mono text-[#a4c9ff]">{value}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={value}
                  onChange={(e) => setThreshold(t.key, Number(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-[#a2abc1]">{t.semantic(value)}</div>
              </div>
            )
          })}
        </div>
      </PanelShell>

      {/* ----------------------------------------------------------------- */}
      {/* 3. Source Weights Table                                            */}
      {/* ----------------------------------------------------------------- */}
      <PanelShell title="Source Weights">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#3f485a26] text-left">
              <th className="pb-2 pr-4 text-[0.625rem] font-bold text-[#6c768a] uppercase tracking-widest">Source Name</th>
              <th className="pb-2 pr-4 text-[0.625rem] font-bold text-[#6c768a] uppercase tracking-widest">Weight</th>
              <th className="pb-2 text-right text-[0.625rem] font-bold text-[#6c768a] uppercase tracking-widest">Current Value</th>
            </tr>
          </thead>
          <tbody>
            {sourceWeights.map((sw) => {
              const displayWeight = Math.round(sw.weight * 100)
              return (
                <tr key={sw.sourceId} className="border-b border-[#3f485a26]">
                  <td className="py-3 pr-4 text-[#dce5fd]">{sw.name}</td>
                  <td className="py-3 pr-4" style={{ minWidth: 200 }}>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={displayWeight}
                      onChange={(e) => setSourceWeight(sw.sourceId, Number(e.target.value) / 100)}
                      className="w-full"
                    />
                  </td>
                  <td className="py-3 text-right text-[0.625rem] font-mono text-[#a4c9ff]">{displayWeight}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <div className="mt-3 flex items-center justify-end border-t border-[#3f485a26] pt-3">
          <span className="text-xs text-[#6c768a]">Total Weight:</span>
          <span className="ml-2 font-mono text-sm text-[#dce5fd]">
            {(totalWeight * 100).toFixed(0)}
          </span>
        </div>
      </PanelShell>

      {/* ----------------------------------------------------------------- */}
      {/* 4. Save Button                                                    */}
      {/* ----------------------------------------------------------------- */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleSave}
          className={`flex-1 py-3 text-sm font-bold uppercase tracking-widest transition-all ${
            saved && saveFlash
              ? 'bg-[#20c472] text-white'
              : 'bg-[#4895EF] text-white hover:bg-[#4895EF]/90'
          }`}
        >
          {saved && saveFlash ? '\u2713 Configuration Saved' : 'Save Configuration'}
        </button>
        {saved && saveFlash && (
          <span className="text-xs text-[#a2abc1]">Last saved: just now</span>
        )}
      </div>
    </div>
  )
}
