import { z } from 'zod'

// --- Domain Schemas ---

export const SourceSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.enum(['official', 'market', 'news', 'social', 'internal', 'analytics']),
  leagueOrDomain: z.string().optional(),
  url: z.string().optional(),
  reliabilityTier: z.enum(['low', 'medium', 'high', 'elite']),
  sourceTrustScore: z.number(),
  latencyClass: z.enum(['instant', 'fast', 'delayed']),
  metadata: z.record(z.string(), z.unknown()).optional(),
})

export const EntitySchema = z.object({
  id: z.string(),
  type: z.enum(['team', 'player', 'event', 'market', 'league', 'topic', 'book']),
  name: z.string(),
  aliases: z.array(z.string()),
  metadata: z.record(z.string(), z.unknown()).optional(),
})

export const MarketSchema = z.object({
  id: z.string(),
  sportsbook: z.string(),
  eventId: z.string(),
  marketType: z.string(),
  line: z.union([z.number(), z.string()]),
  price: z.union([z.number(), z.string()]),
  status: z.enum(['open', 'watch', 'suspended', 'limited']),
  limitState: z.enum(['normal', 'reduced', 'high-risk']).optional(),
  updatedAt: z.string(),
  metadata: z.record(z.string(), z.unknown()).optional(),
})

export const SignalSchema = z.object({
  id: z.string(),
  sourceId: z.string(),
  entityIds: z.array(z.string()),
  marketIds: z.array(z.string()),
  eventId: z.string(),
  title: z.string(),
  summary: z.string(),
  rawContent: z.string().optional(),
  signalType: z.enum([
    'status',
    'injury',
    'news',
    'movement',
    'rumor',
    'model',
    'internal',
  ]),
  timestamp: z.string(),
  noveltyScore: z.number(),
  relevanceScore: z.number(),
  trustScore: z.number(),
  metadata: z.record(z.string(), z.unknown()).optional(),
})

export const ThesisClusterSchema = z.object({
  id: z.string(),
  title: z.string(),
  summary: z.string(),
  category: z.string(),
  eventId: z.string(),
  entityIds: z.array(z.string()),
  marketIds: z.array(z.string()),
  signalIds: z.array(z.string()),
  vulnerabilityScore: z.number(),
  urgencyScore: z.number(),
  confidenceScore: z.number(),
  contradictionScore: z.number(),
  trustScore: z.number(),
  fragilityScore: z.number(),
  exposureSensitivityScore: z.number(),
  status: z.enum([
    'review_now',
    'monitor_closely',
    'low_priority',
    'hold',
    'reject',
  ]),
  createdAt: z.string(),
  updatedAt: z.string(),
  recommendation: z.enum([
    'review_now',
    'monitor',
    'reprice',
    'widen',
    'limit',
    'suspend_review',
    'no_action',
    'escalate',
  ]),
})

export const EvidenceItemSchema = z.object({
  id: z.string(),
  clusterId: z.string(),
  sourceId: z.string(),
  signalId: z.string(),
  stance: z.enum(['supports', 'contradicts', 'neutral']),
  weight: z.number(),
  summary: z.string(),
  timestamp: z.string(),
})

export const ExposureNodeSchema = z.object({
  id: z.string(),
  clusterId: z.string(),
  marketId: z.string(),
  exposureType: z.enum(['main', 'prop', 'parlay', 'derivative']),
  severity: z.number(),
  direction: z.enum(['long', 'short', 'mixed']),
  metadata: z.record(z.string(), z.unknown()).optional(),
})

export const ReviewItemSchema = z.object({
  id: z.string(),
  clusterId: z.string(),
  assignedTo: z.string().optional(),
  priority: z.enum(['critical', 'high', 'medium', 'low']),
  recommendation: z.enum([
    'review_now',
    'monitor',
    'reprice',
    'widen',
    'limit',
    'suspend_review',
    'no_action',
    'escalate',
  ]),
  status: z.enum([
    'unassigned',
    'assigned',
    'reviewing',
    'resolved',
    'dismissed',
  ]),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export const AlertSchema = z.object({
  id: z.string(),
  clusterId: z.string(),
  type: z.enum([
    'stale_line',
    'edge_spike',
    'confidence_upgrade',
    'contradiction_spike',
    'trust_collapse',
    'status_change',
    'review_sla',
    'exposure_threshold',
  ]),
  severity: z.enum(['critical', 'high', 'medium', 'low']),
  title: z.string(),
  body: z.string(),
  isRead: z.boolean(),
  createdAt: z.string(),
})

export const AuditRecordSchema = z.object({
  id: z.string(),
  clusterId: z.string(),
  engine: z.enum([
    'mercury',
    'meteor',
    'comet',
    'nebula',
    'quasar',
    'pulsar',
    'aurora',
    'heimdall',
  ]),
  action: z.string(),
  reason: z.string(),
  timestamp: z.string(),
  traceHash: z.string(),
  metadata: z.record(z.string(), z.unknown()).optional(),
})

export const TimelineEventSchema = z.object({
  ts: z.string(),
  label: z.string(),
  detail: z.string(),
  kind: z.enum(['signal', 'market_move', 'cluster', 'alert', 'action']),
})

export const ThesisDetailSchema = z.object({
  cluster: ThesisClusterSchema,
  markets: z.array(MarketSchema),
  signals: z.array(SignalSchema),
  evidence: z.array(EvidenceItemSchema),
  exposure: z.array(ExposureNodeSchema),
  audit: z.array(AuditRecordSchema),
  sources: z.array(SourceSchema),
  recommendationReason: z.string(),
  trustSummary: z.string(),
  contradictionSummary: z.string(),
  timeline: z.array(TimelineEventSchema),
})

// --- API Response Schemas ---

export const FeedResponseSchema = z.object({
  items: z.array(ThesisClusterSchema),
  total: z.number(),
  filters: z.object({
    leagues: z.array(z.string()),
    marketTypes: z.array(z.string()),
    statuses: z.array(z.string()),
  }),
})

export const QueueResponseSchema = z.object({
  items: z.array(ReviewItemSchema),
  summary: z.object({
    critical: z.number(),
    high: z.number(),
    unassigned: z.number(),
    overdue: z.number(),
  }),
})

export const AlertsResponseSchema = z.object({
  items: z.array(AlertSchema),
  unread: z.number(),
})

export const ExposureResponseSchema = z.object({
  summary: z.object({
    highSensitivity: z.number(),
    concentratedClusters: z.number(),
    activeWatchMarkets: z.number(),
  }),
  nodes: z.array(ExposureNodeSchema),
  clusters: z.array(ThesisClusterSchema),
})

export const SignalsResponseSchema = z.object({
  items: z.array(SignalSchema),
  sources: z.array(SourceSchema),
})

export const AdminResponseSchema = z.object({
  thresholds: z.object({
    vulnerability: z.number(),
    confidence: z.number(),
    contradiction: z.number(),
    trustMinimum: z.number(),
  }),
  mode: z.enum(['normal', 'conservative', 'aggressive', 'lockdown']),
  sourceWeights: z.array(
    z.object({
      sourceType: z.string(),
      weight: z.number(),
    })
  ),
})
