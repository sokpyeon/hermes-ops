'use client'

import { create } from 'zustand'

// ---------------------------------------------------------------------------
// Admin / Mode store
// ---------------------------------------------------------------------------

export type ModePreset = 'conservative' | 'balanced' | 'aggressive' | 'live_trading' | 'research'

export type AdminThresholds = {
  vulnerabilityThreshold: number
  confidenceMinimum: number
  contradictionAlertThreshold: number
  trustMinimum: number
}

export type SourceWeight = {
  sourceId: string
  name: string
  type: string
  weight: number
  enabled: boolean
}

const modePresets: Record<ModePreset, AdminThresholds> = {
  conservative: {
    vulnerabilityThreshold: 55,
    confidenceMinimum: 70,
    contradictionAlertThreshold: 40,
    trustMinimum: 60,
  },
  balanced: {
    vulnerabilityThreshold: 65,
    confidenceMinimum: 55,
    contradictionAlertThreshold: 55,
    trustMinimum: 45,
  },
  aggressive: {
    vulnerabilityThreshold: 80,
    confidenceMinimum: 40,
    contradictionAlertThreshold: 70,
    trustMinimum: 30,
  },
  live_trading: {
    vulnerabilityThreshold: 60,
    confidenceMinimum: 65,
    contradictionAlertThreshold: 50,
    trustMinimum: 55,
  },
  research: {
    vulnerabilityThreshold: 90,
    confidenceMinimum: 30,
    contradictionAlertThreshold: 80,
    trustMinimum: 20,
  },
}

type AdminStore = {
  mode: ModePreset
  thresholds: AdminThresholds
  sourceWeights: SourceWeight[]
  saved: boolean
  setMode: (mode: ModePreset) => void
  setThreshold: (key: keyof AdminThresholds, value: number) => void
  setSourceWeight: (sourceId: string, weight: number) => void
  setSourceWeights: (weights: SourceWeight[]) => void
  save: () => void
}

export const useAdminStore = create<AdminStore>((set) => ({
  mode: 'balanced',
  thresholds: modePresets.balanced,
  sourceWeights: [],
  saved: false,
  setMode: (mode) =>
    set({ mode, thresholds: modePresets[mode], saved: false }),
  setThreshold: (key, value) =>
    set((s) => ({
      thresholds: { ...s.thresholds, [key]: value },
      saved: false,
    })),
  setSourceWeight: (sourceId, weight) =>
    set((s) => ({
      sourceWeights: s.sourceWeights.map((sw) =>
        sw.sourceId === sourceId ? { ...sw, weight } : sw
      ),
      saved: false,
    })),
  setSourceWeights: (weights) => set({ sourceWeights: weights }),
  save: () => set({ saved: true }),
}))

export { modePresets }

// ---------------------------------------------------------------------------
// Alert store
// ---------------------------------------------------------------------------

type AlertStore = {
  unreadCount: number
  readIds: Set<string>
  setUnreadCount: (count: number) => void
  markRead: (id: string) => void
  markAllRead: () => void
}

export const useAlertStore = create<AlertStore>((set) => ({
  unreadCount: 0,
  readIds: new Set<string>(),
  setUnreadCount: (count) => set({ unreadCount: count }),
  markRead: (id) =>
    set((s) => {
      const next = new Set(s.readIds)
      next.add(id)
      return { readIds: next, unreadCount: Math.max(0, s.unreadCount - 1) }
    }),
  markAllRead: () => set({ unreadCount: 0, readIds: new Set<string>() }),
}))

// ---------------------------------------------------------------------------
// Queue action store
// ---------------------------------------------------------------------------

type QueueAction = {
  itemId: string
  action: 'assigned' | 'escalated' | 'reviewed' | 'dismissed'
  timestamp: string
}

type QueueStore = {
  actions: Record<string, QueueAction>
  assignToSelf: (itemId: string) => void
  escalate: (itemId: string) => void
  markReviewed: (itemId: string) => void
  dismiss: (itemId: string) => void
}

export const useQueueStore = create<QueueStore>((set) => ({
  actions: {},
  assignToSelf: (itemId) =>
    set((s) => ({
      actions: {
        ...s.actions,
        [itemId]: { itemId, action: 'assigned', timestamp: new Date().toISOString() },
      },
    })),
  escalate: (itemId) =>
    set((s) => ({
      actions: {
        ...s.actions,
        [itemId]: { itemId, action: 'escalated', timestamp: new Date().toISOString() },
      },
    })),
  markReviewed: (itemId) =>
    set((s) => ({
      actions: {
        ...s.actions,
        [itemId]: { itemId, action: 'reviewed', timestamp: new Date().toISOString() },
      },
    })),
  dismiss: (itemId) =>
    set((s) => ({
      actions: {
        ...s.actions,
        [itemId]: { itemId, action: 'dismissed', timestamp: new Date().toISOString() },
      },
    })),
}))
