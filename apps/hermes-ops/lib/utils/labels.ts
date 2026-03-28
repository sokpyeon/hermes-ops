export function vulnerabilityLabel(score: number): string {
  if (score >= 90) return 'Critical'
  if (score >= 75) return 'High Risk'
  if (score >= 60) return 'Vulnerable'
  if (score >= 40) return 'Watch'
  return 'Stable'
}

export function confidenceLabel(score: number): string {
  if (score >= 80) return 'High'
  if (score >= 60) return 'Medium-High'
  if (score >= 40) return 'Medium'
  return 'Low'
}

export function contradictionLabel(score: number): string {
  if (score >= 75) return 'Severe'
  if (score >= 50) return 'High'
  if (score >= 25) return 'Moderate'
  return 'Low'
}

export function trustLabel(score: number): string {
  if (score >= 80) return 'High Integrity'
  if (score >= 60) return 'Strong'
  if (score >= 40) return 'Limited'
  return 'Weak'
}

export function exposureLabel(score: number): string {
  if (score >= 80) return 'Severe'
  if (score >= 60) return 'High'
  if (score >= 40) return 'Moderate'
  return 'Low'
}

export function fragilityLabel(score: number): string {
  if (score >= 80) return 'Highly Fragile'
  if (score >= 60) return 'Fragile'
  if (score >= 40) return 'Caution'
  return 'Stable'
}

export function scoreColor(score: number): string {
  if (score >= 90) return '#ff1a1a'
  if (score >= 75) return '#e84040'
  if (score >= 60) return '#f97316'
  if (score >= 40) return '#e8a020'
  return '#20c472'
}

export function inverseScoreColor(score: number): string {
  // For trust/confidence where higher is better
  if (score >= 75) return '#20c472'
  if (score >= 60) return '#2d7ff9'
  if (score >= 40) return '#e8a020'
  return '#e84040'
}

export function statusLabel(status: string): string {
  const map: Record<string, string> = {
    review_now: 'REVIEW NOW',
    monitor_closely: 'MONITOR',
    low_priority: 'LOW PRIORITY',
    hold: 'HOLD',
    reject: 'REJECT',
  }
  return map[status] || status.toUpperCase()
}

export function recommendationLabel(rec: string): string {
  const map: Record<string, string> = {
    review_now: 'Review Now',
    monitor: 'Monitor',
    reprice: 'Reprice',
    widen: 'Widen',
    limit: 'Limit',
    suspend_review: 'Suspend',
    no_action: 'No Action',
    escalate: 'Escalate',
  }
  return map[rec] || rec
}

export function priorityLabel(priority: string): string {
  const map: Record<string, string> = {
    critical: 'CRITICAL',
    high: 'HIGH',
    medium: 'MEDIUM',
    low: 'LOW',
  }
  return map[priority] || priority.toUpperCase()
}
