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
// Shared slider styles (dark theme)
// ---------------------------------------------------------------------------

const sliderStyle: React.CSSProperties = {
  WebkitAppearance: 'none',
  appearance: 'none',
  width: '100%',
  height: 6,
  borderRadius: 3,
  background: '#1e293b',
  outline: 'none',
  cursor: 'pointer',
  accentColor: '#2d7ff9',
}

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
      <div>
        <h1 className="text-lg font-semibold text-[#e2e8f0]">Admin Configuration</h1>
        <p className="mt-1 text-xs text-[#64748b]">
          Manage operational mode, thresholds, and source weights
        </p>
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
                className={`rounded-lg border p-4 text-left transition-all ${
                  active
                    ? 'border-[#2d7ff9] bg-[#2d7ff9]/10 shadow-[0_0_15px_rgba(45,127,249,0.3)]'
                    : 'border-[#1e293b] bg-[#111827] hover:border-[#334155]'
                }`}
              >
                <div className="mb-2 text-2xl">{card.icon}</div>
                <div className="text-sm font-medium text-[#e2e8f0]">{card.title}</div>
                <div className="mt-1 text-xs text-[#94a3b8]">{card.description}</div>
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
                  <span className="text-sm text-[#e2e8f0]">{t.label}</span>
                  <span className="text-sm font-mono text-[#2d7ff9]">{value}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={value}
                  onChange={(e) => setThreshold(t.key, Number(e.target.value))}
                  style={sliderStyle}
                />
                <div className="text-xs text-[#94a3b8]">{t.semantic(value)}</div>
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
            <tr className="border-b border-[#1e293b] text-left text-xs font-semibold uppercase tracking-wider text-[#64748b]">
              <th className="pb-2 pr-4">Source Name</th>
              <th className="pb-2 pr-4">Weight</th>
              <th className="pb-2 text-right">Current Value</th>
            </tr>
          </thead>
          <tbody>
            {sourceWeights.map((sw) => {
              const displayWeight = Math.round(sw.weight * 100)
              return (
                <tr key={sw.sourceId} className="border-b border-[#1e293b]/50">
                  <td className="py-3 pr-4 text-[#e2e8f0]">{sw.name}</td>
                  <td className="py-3 pr-4" style={{ minWidth: 200 }}>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={displayWeight}
                      onChange={(e) => setSourceWeight(sw.sourceId, Number(e.target.value) / 100)}
                      style={sliderStyle}
                    />
                  </td>
                  <td className="py-3 text-right font-mono text-[#94a3b8]">{displayWeight}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <div className="mt-3 flex items-center justify-end border-t border-[#1e293b] pt-3">
          <span className="text-xs text-[#64748b]">Total Weight:</span>
          <span className="ml-2 font-mono text-sm text-[#e2e8f0]">
            {(totalWeight * 100).toFixed(0)}
          </span>
        </div>
      </PanelShell>

      {/* ----------------------------------------------------------------- */}
      {/* 4. Save Button                                                    */}
      {/* ----------------------------------------------------------------- */}
      <button
        type="button"
        onClick={handleSave}
        className={`w-full rounded-lg py-3 text-sm font-semibold transition-all ${
          saved && saveFlash
            ? 'bg-emerald-600 text-white'
            : 'bg-[#2d7ff9] text-white hover:bg-[#2d7ff9]/90'
        }`}
      >
        {saved && saveFlash ? '\u2713 Configuration Saved' : 'Save Configuration'}
      </button>
    </div>
  )
}
