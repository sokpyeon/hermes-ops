export type Source = {
  id: string
  name: string
  type: 'official' | 'market' | 'news' | 'social' | 'internal' | 'analytics'
  leagueOrDomain?: string
  url?: string
  reliabilityTier: 'low' | 'medium' | 'high' | 'elite'
  sourceTrustScore: number
  latencyClass: 'instant' | 'fast' | 'delayed'
  metadata?: Record<string, unknown>
}

export type Entity = {
  id: string
  type: 'team' | 'player' | 'event' | 'market' | 'league' | 'topic' | 'book'
  name: string
  aliases: string[]
  metadata?: Record<string, unknown>
}

export type Market = {
  id: string
  sportsbook: string
  eventId: string
  marketType: string
  line: number | string
  price: number | string
  status: 'open' | 'watch' | 'suspended' | 'limited'
  limitState?: 'normal' | 'reduced' | 'high-risk'
  updatedAt: string
  metadata?: Record<string, unknown>
}

export type Signal = {
  id: string
  sourceId: string
  entityIds: string[]
  marketIds: string[]
  eventId: string
  title: string
  summary: string
  rawContent?: string
  signalType:
    | 'status'
    | 'injury'
    | 'news'
    | 'movement'
    | 'rumor'
    | 'model'
    | 'internal'
  timestamp: string
  noveltyScore: number
  relevanceScore: number
  trustScore: number
  metadata?: Record<string, unknown>
}

export type ThesisCluster = {
  id: string
  title: string
  summary: string
  category: string
  eventId: string
  entityIds: string[]
  marketIds: string[]
  signalIds: string[]
  vulnerabilityScore: number
  urgencyScore: number
  confidenceScore: number
  contradictionScore: number
  trustScore: number
  fragilityScore: number
  exposureSensitivityScore: number
  status:
    | 'review_now'
    | 'monitor_closely'
    | 'low_priority'
    | 'hold'
    | 'reject'
  createdAt: string
  updatedAt: string
  recommendation:
    | 'review_now'
    | 'monitor'
    | 'reprice'
    | 'widen'
    | 'limit'
    | 'suspend_review'
    | 'no_action'
    | 'escalate'
}

export type EvidenceItem = {
  id: string
  clusterId: string
  sourceId: string
  signalId: string
  stance: 'supports' | 'contradicts' | 'neutral'
  weight: number
  summary: string
  timestamp: string
}

export type ExposureNode = {
  id: string
  clusterId: string
  marketId: string
  exposureType: 'main' | 'prop' | 'parlay' | 'derivative'
  severity: number
  direction: 'long' | 'short' | 'mixed'
  metadata?: Record<string, unknown>
}

export type ReviewItem = {
  id: string
  clusterId: string
  clusterTitle?: string
  assignedTo?: string
  priority: 'critical' | 'high' | 'medium' | 'low'
  recommendation: ThesisCluster['recommendation']
  status:
    | 'unassigned'
    | 'assigned'
    | 'reviewing'
    | 'resolved'
    | 'dismissed'
  createdAt: string
  updatedAt: string
}

export type Alert = {
  id: string
  clusterId: string
  type:
    | 'stale_line'
    | 'edge_spike'
    | 'confidence_upgrade'
    | 'contradiction_spike'
    | 'trust_collapse'
    | 'status_change'
    | 'review_sla'
    | 'exposure_threshold'
  severity: 'critical' | 'high' | 'medium' | 'low'
  title: string
  body: string
  isRead: boolean
  createdAt: string
}

export type AuditRecord = {
  id: string
  clusterId: string
  engine:
    | 'mercury'
    | 'meteor'
    | 'comet'
    | 'nebula'
    | 'quasar'
    | 'pulsar'
    | 'aurora'
    | 'heimdall'
  action: string
  reason: string
  timestamp: string
  traceHash: string
  metadata?: Record<string, unknown>
}

export type TimelineEvent = {
  ts: string
  label: string
  detail: string
  kind: 'signal' | 'market_move' | 'cluster' | 'alert' | 'action'
}

export type ThesisDetail = {
  cluster: ThesisCluster
  markets: Market[]
  signals: Signal[]
  evidence: EvidenceItem[]
  exposure: ExposureNode[]
  audit: AuditRecord[]
  sources: Source[]
  recommendationReason: string
  trustSummary: string
  contradictionSummary: string
  timeline: TimelineEvent[]
}
