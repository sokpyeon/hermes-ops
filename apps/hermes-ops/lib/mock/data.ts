import type {
  Source,
  Market,
  Signal,
  ThesisCluster,
  EvidenceItem,
  ExposureNode,
  ReviewItem,
  Alert,
  AuditRecord,
  TimelineEvent,
} from '@/lib/types/domain'

// ---------------------------------------------------------------------------
// Helpers — use a fixed base time to avoid hydration mismatches
// ---------------------------------------------------------------------------

const BASE_TIME = new Date('2026-03-27T12:00:00Z').getTime()

function hoursAgo(h: number): string {
  return new Date(BASE_TIME - h * 3600000).toISOString()
}

function minutesAgo(m: number): string {
  return new Date(BASE_TIME - m * 60000).toISOString()
}

// ---------------------------------------------------------------------------
// Sources (15)
// ---------------------------------------------------------------------------

const mockSources: Source[] = [
  { id: 'src-1', name: 'ESPN Injury Feed', type: 'official', reliabilityTier: 'elite', sourceTrustScore: 95, latencyClass: 'instant' },
  { id: 'src-2', name: 'NBA Official Wire', type: 'official', reliabilityTier: 'elite', sourceTrustScore: 98, latencyClass: 'fast' },
  { id: 'src-3', name: 'NFL Transaction Wire', type: 'official', reliabilityTier: 'elite', sourceTrustScore: 97, latencyClass: 'fast' },
  { id: 'src-4', name: 'Pinnacle Line Monitor', type: 'market', reliabilityTier: 'high', sourceTrustScore: 88, latencyClass: 'instant' },
  { id: 'src-5', name: 'Consensus Market Tracker', type: 'market', reliabilityTier: 'high', sourceTrustScore: 82, latencyClass: 'fast' },
  { id: 'src-6', name: 'Betfair Exchange Feed', type: 'market', reliabilityTier: 'high', sourceTrustScore: 85, latencyClass: 'instant' },
  { id: 'src-7', name: 'Action Network', type: 'news', reliabilityTier: 'medium', sourceTrustScore: 72, latencyClass: 'fast' },
  { id: 'src-8', name: 'The Athletic', type: 'news', reliabilityTier: 'high', sourceTrustScore: 84, latencyClass: 'delayed' },
  { id: 'src-9', name: 'X Beat Reporters', type: 'social', reliabilityTier: 'medium', sourceTrustScore: 62, latencyClass: 'instant' },
  { id: 'src-10', name: 'Reddit r/sportsbook', type: 'social', reliabilityTier: 'low', sourceTrustScore: 35, latencyClass: 'delayed' },
  { id: 'src-11', name: 'Polymarket Feed', type: 'market', reliabilityTier: 'high', sourceTrustScore: 80, latencyClass: 'instant' },
  { id: 'src-12', name: 'PredictIt Data', type: 'market', reliabilityTier: 'medium', sourceTrustScore: 68, latencyClass: 'delayed' },
  { id: 'src-13', name: 'Internal Model v4.2', type: 'internal', reliabilityTier: 'elite', sourceTrustScore: 92, latencyClass: 'instant' },
  { id: 'src-14', name: 'Sharp Money Tracker', type: 'analytics', reliabilityTier: 'high', sourceTrustScore: 86, latencyClass: 'fast' },
  { id: 'src-15', name: 'Vegas Insider', type: 'analytics', reliabilityTier: 'medium', sourceTrustScore: 70, latencyClass: 'delayed' },
]

// ---------------------------------------------------------------------------
// Thesis Clusters (16)
// ---------------------------------------------------------------------------

const mockClusters: ThesisCluster[] = [
  // ── NBA (5) ──────────────────────────────────────────────────────────────
  {
    id: 'cluster-1',
    title: 'Injury Confirmation Without Full Market Reprice — Jaylen Brown Knee',
    summary: 'Confirmed knee injury for Jaylen Brown has triggered partial market adjustment on game spread and totals, but player prop markets and derivative same-game parlays remain largely unresponsive. High-trust official source confirmation with minimal contradiction.',
    category: 'NBA',
    eventId: 'event-1',
    entityIds: ['entity-1-1', 'entity-1-2'],
    marketIds: ['market-1-1', 'market-1-2', 'market-1-3'],
    signalIds: ['signal-1-1', 'signal-1-2', 'signal-1-3', 'signal-1-4'],
    vulnerabilityScore: 82,
    urgencyScore: 78,
    confidenceScore: 85,
    contradictionScore: 22,
    trustScore: 88,
    fragilityScore: 45,
    exposureSensitivityScore: 76,
    status: 'review_now',
    recommendation: 'review_now',
    createdAt: hoursAgo(4),
    updatedAt: minutesAgo(45),
  },
  {
    id: 'cluster-2',
    title: 'Correlated Prop Risk Expansion — Playoff Guard Minutes',
    summary: 'Projected increase in guard minutes during playoff overtime-heavy series creates compounding exposure across points, assists, and three-point prop markets with insufficient correlation adjustment.',
    category: 'NBA',
    eventId: 'event-2',
    entityIds: ['entity-2-1', 'entity-2-2'],
    marketIds: ['market-2-1', 'market-2-2', 'market-2-3'],
    signalIds: ['signal-2-1', 'signal-2-2', 'signal-2-3'],
    vulnerabilityScore: 71,
    urgencyScore: 65,
    confidenceScore: 62,
    contradictionScore: 38,
    trustScore: 72,
    fragilityScore: 58,
    exposureSensitivityScore: 83,
    status: 'monitor_closely',
    recommendation: 'limit',
    createdAt: hoursAgo(8),
    updatedAt: hoursAgo(1),
  },
  {
    id: 'cluster-3',
    title: 'Late Official Confirmation vs Social Consensus — Lineup Change',
    summary: 'Beat reporter social consensus has identified a probable starting lineup change 90 minutes before tip, but official confirmation remains pending. Market has partially adjusted based on social signals alone.',
    category: 'NBA',
    eventId: 'event-3',
    entityIds: ['entity-3-1', 'entity-3-2'],
    marketIds: ['market-3-1', 'market-3-2'],
    signalIds: ['signal-3-1', 'signal-3-2', 'signal-3-3', 'signal-3-4'],
    vulnerabilityScore: 64,
    urgencyScore: 52,
    confidenceScore: 55,
    contradictionScore: 61,
    trustScore: 48,
    fragilityScore: 67,
    exposureSensitivityScore: 42,
    status: 'monitor_closely',
    recommendation: 'monitor',
    createdAt: hoursAgo(3),
    updatedAt: minutesAgo(30),
  },
  {
    id: 'cluster-4',
    title: 'Stale Total After Pace Shift — BOS/MIL Game 3',
    summary: 'Coaching staff comments and practice footage indicate a significant pace adjustment for Game 3. Current total of 218.5 does not reflect the anticipated shift toward half-court offensive sets.',
    category: 'NBA',
    eventId: 'event-4',
    entityIds: ['entity-4-1', 'entity-4-2'],
    marketIds: ['market-4-1', 'market-4-2', 'market-4-3'],
    signalIds: ['signal-4-1', 'signal-4-2', 'signal-4-3'],
    vulnerabilityScore: 77,
    urgencyScore: 72,
    confidenceScore: 74,
    contradictionScore: 30,
    trustScore: 79,
    fragilityScore: 52,
    exposureSensitivityScore: 68,
    status: 'review_now',
    recommendation: 'reprice',
    createdAt: hoursAgo(6),
    updatedAt: hoursAgo(1.5),
  },
  {
    id: 'cluster-5',
    title: 'Model Divergence on Series Price — DAL/OKC',
    summary: 'Internal model assigns 58% series win probability to Dallas, while market consensus sits near 44%. Significant divergence driven by different injury return assumptions.',
    category: 'NBA',
    eventId: 'event-5',
    entityIds: ['entity-5-1', 'entity-5-2'],
    marketIds: ['market-5-1', 'market-5-2'],
    signalIds: ['signal-5-1', 'signal-5-2', 'signal-5-3'],
    vulnerabilityScore: 55,
    urgencyScore: 42,
    confidenceScore: 48,
    contradictionScore: 72,
    trustScore: 56,
    fragilityScore: 74,
    exposureSensitivityScore: 35,
    status: 'hold',
    recommendation: 'monitor',
    createdAt: hoursAgo(12),
    updatedAt: hoursAgo(3),
  },

  // ── NFL (4) ──────────────────────────────────────────────────────────────
  {
    id: 'cluster-6',
    title: 'Quarterback Availability Ambiguity — Week 14 SNF',
    summary: 'Starting QB listed as questionable with conflicting practice participation reports. Backup QB pricing not yet reflected in prop markets. Line movement expected to accelerate once status is confirmed.',
    category: 'NFL',
    eventId: 'event-6',
    entityIds: ['entity-6-1', 'entity-6-2'],
    marketIds: ['market-6-1', 'market-6-2', 'market-6-3'],
    signalIds: ['signal-6-1', 'signal-6-2', 'signal-6-3', 'signal-6-4'],
    vulnerabilityScore: 86,
    urgencyScore: 88,
    confidenceScore: 58,
    contradictionScore: 45,
    trustScore: 62,
    fragilityScore: 71,
    exposureSensitivityScore: 91,
    status: 'review_now',
    recommendation: 'review_now',
    createdAt: hoursAgo(5),
    updatedAt: minutesAgo(20),
  },
  {
    id: 'cluster-7',
    title: 'Weather Model Impact Not Priced — DEN/BUF Totals',
    summary: 'Updated NOAA weather models project sustained 25+ mph winds with snow at kickoff. Historical data shows 15-20% reduction in scoring under similar conditions. Current total has not adjusted.',
    category: 'NFL',
    eventId: 'event-7',
    entityIds: ['entity-7-1', 'entity-7-2'],
    marketIds: ['market-7-1', 'market-7-2'],
    signalIds: ['signal-7-1', 'signal-7-2', 'signal-7-3'],
    vulnerabilityScore: 68,
    urgencyScore: 55,
    confidenceScore: 78,
    contradictionScore: 18,
    trustScore: 82,
    fragilityScore: 32,
    exposureSensitivityScore: 54,
    status: 'monitor_closely',
    recommendation: 'reprice',
    createdAt: hoursAgo(7),
    updatedAt: hoursAgo(2),
  },
  {
    id: 'cluster-8',
    title: 'Sharp Money vs Public Consensus Divergence — TNF',
    summary: 'Sharp action has moved the line 1.5 points against heavy public money. Typical sharp-public divergence pattern but no clear catalyst identified yet.',
    category: 'NFL',
    eventId: 'event-8',
    entityIds: ['entity-8-1', 'entity-8-2'],
    marketIds: ['market-8-1', 'market-8-2', 'market-8-3'],
    signalIds: ['signal-8-1', 'signal-8-2', 'signal-8-3'],
    vulnerabilityScore: 62,
    urgencyScore: 48,
    confidenceScore: 66,
    contradictionScore: 55,
    trustScore: 65,
    fragilityScore: 48,
    exposureSensitivityScore: 45,
    status: 'low_priority',
    recommendation: 'monitor',
    createdAt: hoursAgo(10),
    updatedAt: hoursAgo(4),
  },
  {
    id: 'cluster-9',
    title: 'Coaching Change Ripple — Offensive Coordinator Impact',
    summary: 'Mid-season offensive coordinator change affecting scheme and personnel usage. Impact on skill position props and team totals remains uncertain with limited data from new play-caller.',
    category: 'NFL',
    eventId: 'event-9',
    entityIds: ['entity-9-1', 'entity-9-2'],
    marketIds: ['market-9-1', 'market-9-2'],
    signalIds: ['signal-9-1', 'signal-9-2', 'signal-9-3'],
    vulnerabilityScore: 59,
    urgencyScore: 44,
    confidenceScore: 52,
    contradictionScore: 42,
    trustScore: 58,
    fragilityScore: 62,
    exposureSensitivityScore: 38,
    status: 'low_priority',
    recommendation: 'no_action',
    createdAt: hoursAgo(18),
    updatedAt: hoursAgo(6),
  },

  // ── Politics (4) ─────────────────────────────────────────────────────────
  {
    id: 'cluster-10',
    title: 'Narrative Lag vs Signal Shift — Fed Rate Cut June',
    summary: 'Fresh employment data contradicts the dominant June rate cut narrative. Market pricing remains anchored to prior expectation despite material shift in underlying economic indicators.',
    category: 'Macro',
    eventId: 'event-10',
    entityIds: ['entity-10-1', 'entity-10-2'],
    marketIds: ['market-10-1', 'market-10-2', 'market-10-3'],
    signalIds: ['signal-10-1', 'signal-10-2', 'signal-10-3', 'signal-10-4'],
    vulnerabilityScore: 88,
    urgencyScore: 82,
    confidenceScore: 72,
    contradictionScore: 35,
    trustScore: 76,
    fragilityScore: 55,
    exposureSensitivityScore: 85,
    status: 'review_now',
    recommendation: 'escalate',
    createdAt: hoursAgo(3),
    updatedAt: minutesAgo(15),
  },
  {
    id: 'cluster-11',
    title: 'Conviction Collapse — UK Election Polling Divergence',
    summary: 'Three major polls released within 24 hours show directionally opposing shifts. No single narrative holds sufficient trust. Market makers should wait for convergence before significant position changes.',
    category: 'Politics',
    eventId: 'event-11',
    entityIds: ['entity-11-1', 'entity-11-2'],
    marketIds: ['market-11-1', 'market-11-2'],
    signalIds: ['signal-11-1', 'signal-11-2', 'signal-11-3', 'signal-11-4', 'signal-11-5'],
    vulnerabilityScore: 74,
    urgencyScore: 62,
    confidenceScore: 45,
    contradictionScore: 78,
    trustScore: 42,
    fragilityScore: 82,
    exposureSensitivityScore: 65,
    status: 'hold',
    recommendation: 'no_action',
    createdAt: hoursAgo(14),
    updatedAt: hoursAgo(2),
  },
  {
    id: 'cluster-12',
    title: 'Resolution Ambiguity Risk — Executive Order Timing',
    summary: 'Market resolution criteria depend on executive order signing timing, but legal analysis suggests potential for delayed implementation that falls outside the settlement window.',
    category: 'Politics',
    eventId: 'event-12',
    entityIds: ['entity-12-1', 'entity-12-2'],
    marketIds: ['market-12-1', 'market-12-2', 'market-12-3'],
    signalIds: ['signal-12-1', 'signal-12-2', 'signal-12-3'],
    vulnerabilityScore: 66,
    urgencyScore: 58,
    confidenceScore: 55,
    contradictionScore: 48,
    trustScore: 60,
    fragilityScore: 65,
    exposureSensitivityScore: 52,
    status: 'monitor_closely',
    recommendation: 'widen',
    createdAt: hoursAgo(9),
    updatedAt: hoursAgo(1),
  },
  {
    id: 'cluster-13',
    title: 'Social Sentiment Overweight — Primary Nomination Market',
    summary: 'Social media sentiment surge for an underdog candidate is driving volume but lacks institutional polling support or elite endorsement signals.',
    category: 'Politics',
    eventId: 'event-13',
    entityIds: ['entity-13-1', 'entity-13-2'],
    marketIds: ['market-13-1', 'market-13-2'],
    signalIds: ['signal-13-1', 'signal-13-2', 'signal-13-3'],
    vulnerabilityScore: 52,
    urgencyScore: 35,
    confidenceScore: 42,
    contradictionScore: 65,
    trustScore: 35,
    fragilityScore: 70,
    exposureSensitivityScore: 28,
    status: 'hold',
    recommendation: 'no_action',
    createdAt: hoursAgo(20),
    updatedAt: hoursAgo(5),
  },

  // ── Macro (3) ────────────────────────────────────────────────────────────
  {
    id: 'cluster-14',
    title: 'Cross-Market Contagion — Oil Shock Derivative Exposure',
    summary: 'Sudden oil price spike creates cascading exposure across energy-correlated event markets, transportation sector props, and inflation-linked political outcome markets.',
    category: 'Macro',
    eventId: 'event-14',
    entityIds: ['entity-14-1', 'entity-14-2'],
    marketIds: ['market-14-1', 'market-14-2', 'market-14-3'],
    signalIds: ['signal-14-1', 'signal-14-2', 'signal-14-3', 'signal-14-4'],
    vulnerabilityScore: 79,
    urgencyScore: 74,
    confidenceScore: 68,
    contradictionScore: 28,
    trustScore: 75,
    fragilityScore: 58,
    exposureSensitivityScore: 88,
    status: 'review_now',
    recommendation: 'limit',
    createdAt: hoursAgo(2),
    updatedAt: minutesAgo(10),
  },
  {
    id: 'cluster-15',
    title: 'Stale Crypto Correlation — BTC/ETF Event Market',
    summary: 'Bitcoin spot ETF approval market pricing has diverged from underlying BTC price action and regulatory signal flow. Historical correlation breaking down.',
    category: 'Macro',
    eventId: 'event-15',
    entityIds: ['entity-15-1', 'entity-15-2'],
    marketIds: ['market-15-1', 'market-15-2'],
    signalIds: ['signal-15-1', 'signal-15-2', 'signal-15-3'],
    vulnerabilityScore: 61,
    urgencyScore: 45,
    confidenceScore: 58,
    contradictionScore: 52,
    trustScore: 55,
    fragilityScore: 60,
    exposureSensitivityScore: 42,
    status: 'monitor_closely',
    recommendation: 'monitor',
    createdAt: hoursAgo(16),
    updatedAt: hoursAgo(3),
  },
  {
    id: 'cluster-16',
    title: 'Earnings Season Volatility Underpriced — Tech Sector',
    summary: 'Options-implied volatility for tech earnings season sits below historical average despite elevated geopolitical uncertainty and regulatory headwinds.',
    category: 'Macro',
    eventId: 'event-16',
    entityIds: ['entity-16-1', 'entity-16-2'],
    marketIds: ['market-16-1', 'market-16-2'],
    signalIds: ['signal-16-1', 'signal-16-2', 'signal-16-3'],
    vulnerabilityScore: 56,
    urgencyScore: 38,
    confidenceScore: 64,
    contradictionScore: 32,
    trustScore: 70,
    fragilityScore: 42,
    exposureSensitivityScore: 35,
    status: 'low_priority',
    recommendation: 'no_action',
    createdAt: hoursAgo(22),
    updatedAt: hoursAgo(8),
  },
]

// ---------------------------------------------------------------------------
// Markets (~40)
// ---------------------------------------------------------------------------

const mockMarkets: Market[] = [
  // cluster-1: Jaylen Brown Injury
  { id: 'market-1-1', sportsbook: 'FanDuel', eventId: 'event-1', marketType: 'Game Spread', line: -4.5, price: -110, status: 'open', updatedAt: minutesAgo(45) },
  { id: 'market-1-2', sportsbook: 'DraftKings', eventId: 'event-1', marketType: 'Player Props - Points', line: 22.5, price: -115, status: 'watch', limitState: 'reduced', updatedAt: hoursAgo(2) },
  { id: 'market-1-3', sportsbook: 'BetMGM', eventId: 'event-1', marketType: 'Same-Game Parlay Derivative', line: 'SGP', price: '+320', status: 'open', updatedAt: hoursAgo(3) },

  // cluster-2: Playoff Guard Minutes
  { id: 'market-2-1', sportsbook: 'FanDuel', eventId: 'event-2', marketType: 'Player Props - Points', line: 28.5, price: -108, status: 'open', updatedAt: hoursAgo(1) },
  { id: 'market-2-2', sportsbook: 'DraftKings', eventId: 'event-2', marketType: 'Player Props - Assists', line: 8.5, price: -120, status: 'watch', limitState: 'reduced', updatedAt: hoursAgo(2) },
  { id: 'market-2-3', sportsbook: 'Caesars', eventId: 'event-2', marketType: 'Player Props - Threes', line: 3.5, price: +130, status: 'open', updatedAt: hoursAgo(3) },

  // cluster-3: Lineup Change
  { id: 'market-3-1', sportsbook: 'FanDuel', eventId: 'event-3', marketType: 'Game Spread', line: -2.5, price: -105, status: 'open', updatedAt: minutesAgo(30) },
  { id: 'market-3-2', sportsbook: 'DraftKings', eventId: 'event-3', marketType: 'Game Total', line: 224.5, price: -110, status: 'open', updatedAt: minutesAgo(45) },

  // cluster-4: BOS/MIL Pace Shift
  { id: 'market-4-1', sportsbook: 'Pinnacle', eventId: 'event-4', marketType: 'Game Total', line: 218.5, price: -105, status: 'watch', updatedAt: hoursAgo(2) },
  { id: 'market-4-2', sportsbook: 'FanDuel', eventId: 'event-4', marketType: 'First Half Total', line: 110.5, price: -110, status: 'open', updatedAt: hoursAgo(3) },
  { id: 'market-4-3', sportsbook: 'DraftKings', eventId: 'event-4', marketType: 'Team Total — BOS', line: 112.5, price: -112, status: 'open', updatedAt: hoursAgo(4) },

  // cluster-5: DAL/OKC Series
  { id: 'market-5-1', sportsbook: 'FanDuel', eventId: 'event-5', marketType: 'Series Price — DAL', line: '+135', price: '+135', status: 'open', updatedAt: hoursAgo(5) },
  { id: 'market-5-2', sportsbook: 'DraftKings', eventId: 'event-5', marketType: 'Series Price — OKC', line: '-155', price: '-155', status: 'open', updatedAt: hoursAgo(5) },

  // cluster-6: QB Availability SNF
  { id: 'market-6-1', sportsbook: 'FanDuel', eventId: 'event-6', marketType: 'Game Spread', line: -3.0, price: -110, status: 'watch', limitState: 'reduced', updatedAt: minutesAgo(20) },
  { id: 'market-6-2', sportsbook: 'DraftKings', eventId: 'event-6', marketType: 'Player Props - Pass Yards', line: 265.5, price: -110, status: 'suspended', limitState: 'high-risk', updatedAt: minutesAgo(10) },
  { id: 'market-6-3', sportsbook: 'BetMGM', eventId: 'event-6', marketType: 'Game Moneyline', line: '-150', price: '-150', status: 'watch', updatedAt: minutesAgo(30) },

  // cluster-7: Weather DEN/BUF
  { id: 'market-7-1', sportsbook: 'Pinnacle', eventId: 'event-7', marketType: 'Game Total', line: 44.5, price: -110, status: 'open', updatedAt: hoursAgo(4) },
  { id: 'market-7-2', sportsbook: 'FanDuel', eventId: 'event-7', marketType: 'First Half Total', line: 22.5, price: -108, status: 'open', updatedAt: hoursAgo(5) },

  // cluster-8: Sharp vs Public TNF
  { id: 'market-8-1', sportsbook: 'Pinnacle', eventId: 'event-8', marketType: 'Game Spread', line: -1.5, price: -102, status: 'open', updatedAt: hoursAgo(3) },
  { id: 'market-8-2', sportsbook: 'FanDuel', eventId: 'event-8', marketType: 'Game Spread', line: -3.0, price: -110, status: 'open', updatedAt: hoursAgo(6) },
  { id: 'market-8-3', sportsbook: 'DraftKings', eventId: 'event-8', marketType: 'Game Total', line: 46.5, price: -110, status: 'open', updatedAt: hoursAgo(5) },

  // cluster-9: OC Change
  { id: 'market-9-1', sportsbook: 'FanDuel', eventId: 'event-9', marketType: 'Team Total', line: 22.5, price: -110, status: 'open', updatedAt: hoursAgo(8) },
  { id: 'market-9-2', sportsbook: 'DraftKings', eventId: 'event-9', marketType: 'Player Props - Rush Yards', line: 72.5, price: -115, status: 'open', updatedAt: hoursAgo(10) },

  // cluster-10: Fed Rate Cut
  { id: 'market-10-1', sportsbook: 'Polymarket', eventId: 'event-10', marketType: 'Fed Rate Cut June — Yes', line: 62, price: 62, status: 'open', updatedAt: minutesAgo(15) },
  { id: 'market-10-2', sportsbook: 'PredictIt', eventId: 'event-10', marketType: 'Fed Rate Cut June — Yes', line: 65, price: 65, status: 'open', updatedAt: minutesAgo(40) },
  { id: 'market-10-3', sportsbook: 'Kalshi', eventId: 'event-10', marketType: 'Fed Rate Cut June — No', line: 38, price: 38, status: 'open', updatedAt: minutesAgo(20) },

  // cluster-11: UK Election
  { id: 'market-11-1', sportsbook: 'Betfair', eventId: 'event-11', marketType: 'Next PM — Party A', line: 1.45, price: 1.45, status: 'open', updatedAt: hoursAgo(2) },
  { id: 'market-11-2', sportsbook: 'Polymarket', eventId: 'event-11', marketType: 'UK Election Majority', line: 58, price: 58, status: 'open', updatedAt: hoursAgo(3) },

  // cluster-12: Executive Order
  { id: 'market-12-1', sportsbook: 'Polymarket', eventId: 'event-12', marketType: 'EO Signed by March 31', line: 72, price: 72, status: 'watch', updatedAt: hoursAgo(1) },
  { id: 'market-12-2', sportsbook: 'Kalshi', eventId: 'event-12', marketType: 'EO Signed by March 31', line: 68, price: 68, status: 'open', updatedAt: hoursAgo(2) },
  { id: 'market-12-3', sportsbook: 'PredictIt', eventId: 'event-12', marketType: 'EO Implementation Q1', line: 55, price: 55, status: 'open', updatedAt: hoursAgo(4) },

  // cluster-13: Primary Nomination
  { id: 'market-13-1', sportsbook: 'Polymarket', eventId: 'event-13', marketType: 'Nomination — Underdog', line: 8, price: 8, status: 'open', updatedAt: hoursAgo(4) },
  { id: 'market-13-2', sportsbook: 'PredictIt', eventId: 'event-13', marketType: 'Nomination — Underdog', line: 12, price: 12, status: 'open', updatedAt: hoursAgo(6) },

  // cluster-14: Oil Shock
  { id: 'market-14-1', sportsbook: 'Polymarket', eventId: 'event-14', marketType: 'Oil Above $95 by EOQ', line: 42, price: 42, status: 'watch', updatedAt: minutesAgo(10) },
  { id: 'market-14-2', sportsbook: 'Kalshi', eventId: 'event-14', marketType: 'Gasoline Price Spike', line: 55, price: 55, status: 'open', updatedAt: minutesAgo(25) },
  { id: 'market-14-3', sportsbook: 'PredictIt', eventId: 'event-14', marketType: 'Inflation Above 3.5%', line: 38, price: 38, status: 'open', updatedAt: hoursAgo(1) },

  // cluster-15: BTC/ETF
  { id: 'market-15-1', sportsbook: 'Polymarket', eventId: 'event-15', marketType: 'BTC Spot ETF Approved Q1', line: 82, price: 82, status: 'open', updatedAt: hoursAgo(3) },
  { id: 'market-15-2', sportsbook: 'Kalshi', eventId: 'event-15', marketType: 'BTC Above 80k EOQ', line: 48, price: 48, status: 'open', updatedAt: hoursAgo(5) },

  // cluster-16: Tech Earnings
  { id: 'market-16-1', sportsbook: 'Kalshi', eventId: 'event-16', marketType: 'NASDAQ +5% Next Month', line: 28, price: 28, status: 'open', updatedAt: hoursAgo(8) },
  { id: 'market-16-2', sportsbook: 'Polymarket', eventId: 'event-16', marketType: 'Tech Earnings Beat Rate > 70%', line: 62, price: 62, status: 'open', updatedAt: hoursAgo(10) },
]

// ---------------------------------------------------------------------------
// Signals (~60)
// ---------------------------------------------------------------------------

const mockSignals: Signal[] = [
  // cluster-1
  { id: 'signal-1-1', sourceId: 'src-1', entityIds: ['entity-1-1'], marketIds: ['market-1-1'], eventId: 'event-1', title: 'Brown listed out with knee injury', summary: 'Official injury report confirms Brown will miss tonight\'s game with left knee soreness.', signalType: 'injury', timestamp: minutesAgo(90), noveltyScore: 92, relevanceScore: 95, trustScore: 96 },
  { id: 'signal-1-2', sourceId: 'src-2', entityIds: ['entity-1-1'], marketIds: ['market-1-1', 'market-1-2'], eventId: 'event-1', title: 'NBA official injury designation — OUT', summary: 'NBA Wire confirms Jaylen Brown officially listed as OUT for tonight.', signalType: 'status', timestamp: minutesAgo(80), noveltyScore: 45, relevanceScore: 90, trustScore: 98 },
  { id: 'signal-1-3', sourceId: 'src-9', entityIds: ['entity-1-1'], marketIds: ['market-1-2'], eventId: 'event-1', title: 'Beat reporter: Brown missed shootaround', summary: 'Celtics beat reporter confirms Brown was absent from morning shootaround, knee wrapped.', signalType: 'rumor', timestamp: hoursAgo(4), noveltyScore: 88, relevanceScore: 82, trustScore: 62 },
  { id: 'signal-1-4', sourceId: 'src-4', entityIds: ['entity-1-2'], marketIds: ['market-1-1'], eventId: 'event-1', title: 'Pinnacle spread moves to -4.5', summary: 'Pinnacle adjusted spread from -6.5 to -4.5 following injury confirmation.', signalType: 'movement', timestamp: hoursAgo(3), noveltyScore: 78, relevanceScore: 88, trustScore: 88 },

  // cluster-2
  { id: 'signal-2-1', sourceId: 'src-13', entityIds: ['entity-2-1'], marketIds: ['market-2-1', 'market-2-2'], eventId: 'event-2', title: 'Model projects 38+ min for guards in OT-heavy series', summary: 'Internal model simulations project guards averaging 38.2 minutes in series with 30%+ OT probability.', signalType: 'model', timestamp: hoursAgo(2), noveltyScore: 75, relevanceScore: 82, trustScore: 92 },
  { id: 'signal-2-2', sourceId: 'src-14', entityIds: ['entity-2-1', 'entity-2-2'], marketIds: ['market-2-1', 'market-2-2', 'market-2-3'], eventId: 'event-2', title: 'Prop correlation gap identified', summary: 'Sharp money tracker flags insufficient correlation adjustment across linked guard props.', signalType: 'internal', timestamp: hoursAgo(3), noveltyScore: 82, relevanceScore: 78, trustScore: 86 },
  { id: 'signal-2-3', sourceId: 'src-8', entityIds: ['entity-2-1'], marketIds: ['market-2-1'], eventId: 'event-2', title: 'Athletic: playoff minutes trending up across league', summary: 'The Athletic analysis shows playoff starters averaging 3.4 more minutes than regular season.', signalType: 'news', timestamp: hoursAgo(6), noveltyScore: 55, relevanceScore: 65, trustScore: 84 },

  // cluster-3
  { id: 'signal-3-1', sourceId: 'src-9', entityIds: ['entity-3-1'], marketIds: ['market-3-1'], eventId: 'event-3', title: 'Beat reporter: expected lineup swap', summary: 'Two beat reporters independently report likely starting lineup change with bench player moving to starting five.', signalType: 'rumor', timestamp: minutesAgo(90), noveltyScore: 85, relevanceScore: 78, trustScore: 58 },
  { id: 'signal-3-2', sourceId: 'src-10', entityIds: ['entity-3-1'], marketIds: ['market-3-1'], eventId: 'event-3', title: 'Reddit discussion on lineup speculation', summary: 'r/sportsbook thread aggregates social signals pointing to lineup change. Low individual reliability.', signalType: 'rumor', timestamp: minutesAgo(60), noveltyScore: 30, relevanceScore: 45, trustScore: 32 },
  { id: 'signal-3-3', sourceId: 'src-4', entityIds: ['entity-3-2'], marketIds: ['market-3-1'], eventId: 'event-3', title: 'Pinnacle line holds steady', summary: 'Pinnacle has not adjusted the spread, suggesting sharp market not yet convinced on lineup change.', signalType: 'movement', timestamp: minutesAgo(45), noveltyScore: 60, relevanceScore: 72, trustScore: 85 },
  { id: 'signal-3-4', sourceId: 'src-7', entityIds: ['entity-3-1'], marketIds: ['market-3-2'], eventId: 'event-3', title: 'Action Network: market starting to react', summary: 'Total has shifted 1 point at two books, suggesting partial social-driven adjustment.', signalType: 'movement', timestamp: minutesAgo(30), noveltyScore: 65, relevanceScore: 70, trustScore: 72 },

  // cluster-4
  { id: 'signal-4-1', sourceId: 'src-8', entityIds: ['entity-4-1'], marketIds: ['market-4-1'], eventId: 'event-4', title: 'Athletic: Mazzulla hints at pace change', summary: 'Post-practice quotes from Mazzulla emphasize half-court execution and limiting transition opportunities for MIL.', signalType: 'news', timestamp: hoursAgo(5), noveltyScore: 88, relevanceScore: 85, trustScore: 82 },
  { id: 'signal-4-2', sourceId: 'src-13', entityIds: ['entity-4-1', 'entity-4-2'], marketIds: ['market-4-1', 'market-4-2'], eventId: 'event-4', title: 'Model: pace-adjusted total projects 211.3', summary: 'Internal model projects total of 211.3 under half-court-heavy scheme, 7.2 points below current line.', signalType: 'model', timestamp: hoursAgo(3), noveltyScore: 80, relevanceScore: 92, trustScore: 92 },
  { id: 'signal-4-3', sourceId: 'src-4', entityIds: ['entity-4-2'], marketIds: ['market-4-1'], eventId: 'event-4', title: 'Pinnacle total unchanged at 218.5', summary: 'Pinnacle market has not moved despite pace shift signals, suggesting stale pricing.', signalType: 'movement', timestamp: hoursAgo(2), noveltyScore: 70, relevanceScore: 80, trustScore: 88 },

  // cluster-5
  { id: 'signal-5-1', sourceId: 'src-13', entityIds: ['entity-5-1'], marketIds: ['market-5-1'], eventId: 'event-5', title: 'Model: DAL 58% series win prob', summary: 'Internal model assigns 58% to Dallas based on projected injury return timeline for key player.', signalType: 'model', timestamp: hoursAgo(6), noveltyScore: 72, relevanceScore: 80, trustScore: 92 },
  { id: 'signal-5-2', sourceId: 'src-5', entityIds: ['entity-5-1', 'entity-5-2'], marketIds: ['market-5-1', 'market-5-2'], eventId: 'event-5', title: 'Market consensus: OKC -155', summary: 'Consensus tracker shows market pricing OKC at ~60% implied probability, 14 points above internal model.', signalType: 'movement', timestamp: hoursAgo(5), noveltyScore: 55, relevanceScore: 75, trustScore: 82 },
  { id: 'signal-5-3', sourceId: 'src-9', entityIds: ['entity-5-1'], marketIds: ['market-5-1'], eventId: 'event-5', title: 'Reporter: key DAL player progressing in rehab', summary: 'Beat reporter tweets video of player doing on-court drills. Return timeline may be accelerating.', signalType: 'rumor', timestamp: hoursAgo(4), noveltyScore: 78, relevanceScore: 72, trustScore: 58 },

  // cluster-6
  { id: 'signal-6-1', sourceId: 'src-3', entityIds: ['entity-6-1'], marketIds: ['market-6-1'], eventId: 'event-6', title: 'QB listed questionable on official report', summary: 'NFL injury report lists starting QB as questionable with ankle designation.', signalType: 'injury', timestamp: hoursAgo(4), noveltyScore: 90, relevanceScore: 95, trustScore: 97 },
  { id: 'signal-6-2', sourceId: 'src-9', entityIds: ['entity-6-1'], marketIds: ['market-6-2'], eventId: 'event-6', title: 'Reporter: QB limited in Friday practice', summary: 'Beat reporter notes QB was limited participant in Friday practice, did not throw deep routes.', signalType: 'injury', timestamp: hoursAgo(3), noveltyScore: 78, relevanceScore: 88, trustScore: 60 },
  { id: 'signal-6-3', sourceId: 'src-7', entityIds: ['entity-6-1'], marketIds: ['market-6-1', 'market-6-2'], eventId: 'event-6', title: 'Action Network: conflicting practice reports', summary: 'Two reporters give differing accounts of practice participation level. Ambiguity remains high.', signalType: 'news', timestamp: hoursAgo(2), noveltyScore: 72, relevanceScore: 82, trustScore: 70 },
  { id: 'signal-6-4', sourceId: 'src-14', entityIds: ['entity-6-2'], marketIds: ['market-6-2'], eventId: 'event-6', title: 'Backup QB prop exposure flagged', summary: 'Sharp money tracker identifies zero backup QB prop pricing despite questionable starter designation.', signalType: 'internal', timestamp: minutesAgo(45), noveltyScore: 85, relevanceScore: 90, trustScore: 86 },

  // cluster-7
  { id: 'signal-7-1', sourceId: 'src-13', entityIds: ['entity-7-1', 'entity-7-2'], marketIds: ['market-7-1'], eventId: 'event-7', title: 'NOAA model: 25+ mph winds at kickoff', summary: 'Updated NOAA forecast projects sustained 25-30 mph winds with snow beginning 2 hours before kickoff.', signalType: 'model', timestamp: hoursAgo(4), noveltyScore: 88, relevanceScore: 90, trustScore: 92 },
  { id: 'signal-7-2', sourceId: 'src-13', entityIds: ['entity-7-1', 'entity-7-2'], marketIds: ['market-7-1', 'market-7-2'], eventId: 'event-7', title: 'Historical weather-scoring analysis', summary: 'Internal model shows 15-20% scoring reduction in games with 25+ mph sustained winds. Implies total closer to 37-38.', signalType: 'model', timestamp: hoursAgo(3), noveltyScore: 75, relevanceScore: 85, trustScore: 92 },
  { id: 'signal-7-3', sourceId: 'src-15', entityIds: ['entity-7-1'], marketIds: ['market-7-1'], eventId: 'event-7', title: 'Vegas Insider: total still 44.5', summary: 'No movement detected on totals at major books. Weather data not yet priced in.', signalType: 'movement', timestamp: hoursAgo(2), noveltyScore: 60, relevanceScore: 70, trustScore: 70 },

  // cluster-8
  { id: 'signal-8-1', sourceId: 'src-14', entityIds: ['entity-8-1', 'entity-8-2'], marketIds: ['market-8-1'], eventId: 'event-8', title: 'Sharp money moving line against public', summary: 'Sharp money tracker shows coordinated sharp action moving Pinnacle line 1.5 pts against 72% public side.', signalType: 'movement', timestamp: hoursAgo(6), noveltyScore: 78, relevanceScore: 75, trustScore: 86 },
  { id: 'signal-8-2', sourceId: 'src-5', entityIds: ['entity-8-1'], marketIds: ['market-8-1', 'market-8-2'], eventId: 'event-8', title: 'Consensus: 72% public on home team', summary: 'Consensus tracker shows heavy public action on home team spread while line moves opposite direction.', signalType: 'movement', timestamp: hoursAgo(5), noveltyScore: 55, relevanceScore: 68, trustScore: 82 },
  { id: 'signal-8-3', sourceId: 'src-10', entityIds: ['entity-8-1'], marketIds: ['market-8-2'], eventId: 'event-8', title: 'Reddit thread: possible injury not yet reported', summary: 'Unverified Reddit post claims home team starter was seen in walking boot. No official confirmation.', signalType: 'rumor', timestamp: hoursAgo(4), noveltyScore: 65, relevanceScore: 55, trustScore: 28 },

  // cluster-9
  { id: 'signal-9-1', sourceId: 'src-3', entityIds: ['entity-9-1'], marketIds: ['market-9-1'], eventId: 'event-9', title: 'OC fired mid-season', summary: 'NFL transaction wire confirms offensive coordinator has been relieved of duties effective immediately.', signalType: 'news', timestamp: hoursAgo(18), noveltyScore: 95, relevanceScore: 85, trustScore: 97 },
  { id: 'signal-9-2', sourceId: 'src-8', entityIds: ['entity-9-1', 'entity-9-2'], marketIds: ['market-9-1', 'market-9-2'], eventId: 'event-9', title: 'Athletic: scheme change expected under new OC', summary: 'Detailed analysis projects shift from spread concepts to power run game under interim coordinator.', signalType: 'news', timestamp: hoursAgo(12), noveltyScore: 72, relevanceScore: 78, trustScore: 84 },
  { id: 'signal-9-3', sourceId: 'src-15', entityIds: ['entity-9-2'], marketIds: ['market-9-2'], eventId: 'event-9', title: 'Vegas Insider: props unchanged', summary: 'Skill position props have not adjusted to reflect potential scheme change. Market appears slow to react.', signalType: 'movement', timestamp: hoursAgo(8), noveltyScore: 55, relevanceScore: 62, trustScore: 70 },

  // cluster-10
  { id: 'signal-10-1', sourceId: 'src-13', entityIds: ['entity-10-1'], marketIds: ['market-10-1'], eventId: 'event-10', title: 'Employment data: +312K jobs, above consensus', summary: 'BLS non-farm payrolls report significantly beats expectations. Labor market tighter than rate-cut narrative implies.', signalType: 'model', timestamp: hoursAgo(3), noveltyScore: 95, relevanceScore: 95, trustScore: 95 },
  { id: 'signal-10-2', sourceId: 'src-11', entityIds: ['entity-10-1'], marketIds: ['market-10-1', 'market-10-2'], eventId: 'event-10', title: 'Polymarket: June cut still at 62%', summary: 'Polymarket pricing largely unchanged despite jobs report. Narrative anchoring evident.', signalType: 'movement', timestamp: hoursAgo(2), noveltyScore: 80, relevanceScore: 88, trustScore: 80 },
  { id: 'signal-10-3', sourceId: 'src-6', entityIds: ['entity-10-2'], marketIds: ['market-10-3'], eventId: 'event-10', title: 'Betfair fed funds futures imply lower cut odds', summary: 'Betfair exchange activity shows institutional money repricing rate path. Divergence from prediction markets widening.', signalType: 'movement', timestamp: hoursAgo(1), noveltyScore: 85, relevanceScore: 90, trustScore: 85 },
  { id: 'signal-10-4', sourceId: 'src-8', entityIds: ['entity-10-1'], marketIds: ['market-10-1'], eventId: 'event-10', title: 'Athletic: Fed governors hawkish in post-data commentary', summary: 'Two Fed governors make hawkish public remarks following jobs data. Tone shift from prior messaging.', signalType: 'news', timestamp: minutesAgo(45), noveltyScore: 82, relevanceScore: 85, trustScore: 84 },

  // cluster-11
  { id: 'signal-11-1', sourceId: 'src-8', entityIds: ['entity-11-1'], marketIds: ['market-11-1'], eventId: 'event-11', title: 'YouGov poll: Party A +6', summary: 'YouGov poll shows Party A leading by 6 points, a 3-point swing from prior week.', signalType: 'news', timestamp: hoursAgo(10), noveltyScore: 82, relevanceScore: 85, trustScore: 78 },
  { id: 'signal-11-2', sourceId: 'src-7', entityIds: ['entity-11-1'], marketIds: ['market-11-1'], eventId: 'event-11', title: 'Survation poll: Party A +2', summary: 'Survation poll shows much narrower lead, contradicting YouGov trend.', signalType: 'news', timestamp: hoursAgo(8), noveltyScore: 78, relevanceScore: 82, trustScore: 72 },
  { id: 'signal-11-3', sourceId: 'src-7', entityIds: ['entity-11-2'], marketIds: ['market-11-2'], eventId: 'event-11', title: 'Redfield poll: Party B gains 4 points', summary: 'Third poll shows directionally opposite movement, with Party B surging. Maximum polling divergence.', signalType: 'news', timestamp: hoursAgo(6), noveltyScore: 85, relevanceScore: 80, trustScore: 68 },
  { id: 'signal-11-4', sourceId: 'src-11', entityIds: ['entity-11-1'], marketIds: ['market-11-1', 'market-11-2'], eventId: 'event-11', title: 'Polymarket volume spikes on divergence', summary: 'Trading volume up 340% as market participants react to contradictory polling signals.', signalType: 'movement', timestamp: hoursAgo(4), noveltyScore: 72, relevanceScore: 75, trustScore: 80 },
  { id: 'signal-11-5', sourceId: 'src-12', entityIds: ['entity-11-1'], marketIds: ['market-11-2'], eventId: 'event-11', title: 'PredictIt: majority market swings', summary: 'PredictIt majority market moved 8 cents in 4 hours before partial reversion. High fragility.', signalType: 'movement', timestamp: hoursAgo(3), noveltyScore: 68, relevanceScore: 70, trustScore: 68 },

  // cluster-12
  { id: 'signal-12-1', sourceId: 'src-8', entityIds: ['entity-12-1'], marketIds: ['market-12-1'], eventId: 'event-12', title: 'Legal analysis: implementation may be delayed', summary: 'Constitutional law experts note potential for injunction that delays implementation beyond settlement window.', signalType: 'news', timestamp: hoursAgo(6), noveltyScore: 80, relevanceScore: 85, trustScore: 82 },
  { id: 'signal-12-2', sourceId: 'src-11', entityIds: ['entity-12-1'], marketIds: ['market-12-1', 'market-12-2'], eventId: 'event-12', title: 'Polymarket: signing market vs implementation market diverge', summary: 'Signing market at 72% while implementation market sits at 55%, reflecting legal uncertainty gap.', signalType: 'movement', timestamp: hoursAgo(3), noveltyScore: 75, relevanceScore: 80, trustScore: 80 },
  { id: 'signal-12-3', sourceId: 'src-9', entityIds: ['entity-12-2'], marketIds: ['market-12-3'], eventId: 'event-12', title: 'WH reporter: signing expected this week', summary: 'White House correspondent reports signing ceremony being planned. No official confirmation yet.', signalType: 'rumor', timestamp: hoursAgo(1), noveltyScore: 82, relevanceScore: 78, trustScore: 58 },

  // cluster-13
  { id: 'signal-13-1', sourceId: 'src-9', entityIds: ['entity-13-1'], marketIds: ['market-13-1'], eventId: 'event-13', title: 'Social media surge for underdog candidate', summary: 'Candidate\'s viral moment generates 2M+ views and trending hashtag. Social sentiment sharply positive.', signalType: 'rumor', timestamp: hoursAgo(12), noveltyScore: 78, relevanceScore: 65, trustScore: 38 },
  { id: 'signal-13-2', sourceId: 'src-10', entityIds: ['entity-13-1'], marketIds: ['market-13-1', 'market-13-2'], eventId: 'event-13', title: 'Reddit: prediction market manipulation concerns', summary: 'Discussion thread alleges coordinated buying on prediction markets timed with social campaign.', signalType: 'rumor', timestamp: hoursAgo(8), noveltyScore: 62, relevanceScore: 55, trustScore: 30 },
  { id: 'signal-13-3', sourceId: 'src-12', entityIds: ['entity-13-1'], marketIds: ['market-13-2'], eventId: 'event-13', title: 'PredictIt volume spike without polling support', summary: 'PredictIt shares doubled in price on volume but no major poll shows candidate above 5%.', signalType: 'movement', timestamp: hoursAgo(5), noveltyScore: 72, relevanceScore: 68, trustScore: 65 },

  // cluster-14
  { id: 'signal-14-1', sourceId: 'src-6', entityIds: ['entity-14-1'], marketIds: ['market-14-1'], eventId: 'event-14', title: 'Brent crude spikes 8% on supply disruption', summary: 'Brent crude jumps to $94.50 following reports of major pipeline disruption in Middle East.', signalType: 'movement', timestamp: hoursAgo(2), noveltyScore: 95, relevanceScore: 92, trustScore: 85 },
  { id: 'signal-14-2', sourceId: 'src-13', entityIds: ['entity-14-1', 'entity-14-2'], marketIds: ['market-14-1', 'market-14-2', 'market-14-3'], eventId: 'event-14', title: 'Model: cascading exposure across 3 market clusters', summary: 'Internal model identifies correlated exposure across oil, transportation, and inflation event markets totaling significant notional.', signalType: 'model', timestamp: hoursAgo(1.5), noveltyScore: 88, relevanceScore: 95, trustScore: 92 },
  { id: 'signal-14-3', sourceId: 'src-7', entityIds: ['entity-14-2'], marketIds: ['market-14-2'], eventId: 'event-14', title: 'Action Network: gasoline price markets lagging', summary: 'Gasoline price event markets have not adjusted to reflect crude oil spike. Repricing lag identified.', signalType: 'news', timestamp: hoursAgo(1), noveltyScore: 75, relevanceScore: 80, trustScore: 72 },
  { id: 'signal-14-4', sourceId: 'src-11', entityIds: ['entity-14-1'], marketIds: ['market-14-3'], eventId: 'event-14', title: 'Polymarket inflation market stable', summary: 'Inflation markets have not moved despite oil shock. Either market is discounting the move or has not caught up.', signalType: 'movement', timestamp: minutesAgo(30), noveltyScore: 70, relevanceScore: 78, trustScore: 80 },

  // cluster-15
  { id: 'signal-15-1', sourceId: 'src-11', entityIds: ['entity-15-1'], marketIds: ['market-15-1'], eventId: 'event-15', title: 'Polymarket: BTC ETF approval at 82%', summary: 'Approval market remains elevated despite recent BTC price weakness. Correlation breaking down.', signalType: 'movement', timestamp: hoursAgo(6), noveltyScore: 65, relevanceScore: 75, trustScore: 80 },
  { id: 'signal-15-2', sourceId: 'src-6', entityIds: ['entity-15-2'], marketIds: ['market-15-2'], eventId: 'event-15', title: 'BTC drops 6% in 24 hours', summary: 'Bitcoin spot price falls from $82k to $77k without clear fundamental catalyst. Approval market does not follow.', signalType: 'movement', timestamp: hoursAgo(4), noveltyScore: 72, relevanceScore: 80, trustScore: 85 },
  { id: 'signal-15-3', sourceId: 'src-13', entityIds: ['entity-15-1', 'entity-15-2'], marketIds: ['market-15-1', 'market-15-2'], eventId: 'event-15', title: 'Model: historical correlation r=0.72 now r=0.31', summary: 'Internal correlation tracker shows BTC price / ETF approval market correlation has broken down from 0.72 to 0.31 over past week.', signalType: 'model', timestamp: hoursAgo(3), noveltyScore: 80, relevanceScore: 85, trustScore: 92 },

  // cluster-16
  { id: 'signal-16-1', sourceId: 'src-13', entityIds: ['entity-16-1'], marketIds: ['market-16-1'], eventId: 'event-16', title: 'Model: implied vol 18% vs historical avg 24%', summary: 'Options-implied volatility for mega-cap tech earnings sits at 18%, well below 5-year average of 24%.', signalType: 'model', timestamp: hoursAgo(12), noveltyScore: 70, relevanceScore: 75, trustScore: 92 },
  { id: 'signal-16-2', sourceId: 'src-8', entityIds: ['entity-16-1', 'entity-16-2'], marketIds: ['market-16-1', 'market-16-2'], eventId: 'event-16', title: 'Athletic: regulatory headwinds for big tech', summary: 'Analysis highlights pending antitrust actions and new AI regulation proposals that could impact earnings guidance.', signalType: 'news', timestamp: hoursAgo(10), noveltyScore: 55, relevanceScore: 62, trustScore: 84 },
  { id: 'signal-16-3', sourceId: 'src-15', entityIds: ['entity-16-2'], marketIds: ['market-16-2'], eventId: 'event-16', title: 'Vegas Insider: earnings beat rate market quiet', summary: 'Low trading volume on tech earnings beat rate markets. Participants appear complacent.', signalType: 'movement', timestamp: hoursAgo(8), noveltyScore: 45, relevanceScore: 55, trustScore: 70 },
]

// ---------------------------------------------------------------------------
// Evidence (~60)
// ---------------------------------------------------------------------------

const mockEvidence: EvidenceItem[] = [
  // cluster-1
  { id: 'ev-1-1', clusterId: 'cluster-1', sourceId: 'src-1', signalId: 'signal-1-1', stance: 'supports', weight: 0.95, summary: 'Official ESPN injury feed confirms Brown OUT — highest reliability tier.', timestamp: minutesAgo(90) },
  { id: 'ev-1-2', clusterId: 'cluster-1', sourceId: 'src-2', signalId: 'signal-1-2', stance: 'supports', weight: 0.98, summary: 'NBA Wire official designation corroborates injury status.', timestamp: minutesAgo(80) },
  { id: 'ev-1-3', clusterId: 'cluster-1', sourceId: 'src-9', signalId: 'signal-1-3', stance: 'supports', weight: 0.55, summary: 'Beat reporter social signal preceded official confirmation — directionally consistent.', timestamp: hoursAgo(4) },
  { id: 'ev-1-4', clusterId: 'cluster-1', sourceId: 'src-10', signalId: 'signal-1-3', stance: 'contradicts', weight: 0.2, summary: 'Reddit user claims injury is precautionary rest, not structural. Low reliability.', timestamp: hoursAgo(3) },

  // cluster-2
  { id: 'ev-2-1', clusterId: 'cluster-2', sourceId: 'src-13', signalId: 'signal-2-1', stance: 'supports', weight: 0.88, summary: 'Internal model projects elevated minutes with high confidence.', timestamp: hoursAgo(2) },
  { id: 'ev-2-2', clusterId: 'cluster-2', sourceId: 'src-14', signalId: 'signal-2-2', stance: 'supports', weight: 0.82, summary: 'Sharp money tracker confirms correlation gap in prop pricing.', timestamp: hoursAgo(3) },
  { id: 'ev-2-3', clusterId: 'cluster-2', sourceId: 'src-8', signalId: 'signal-2-3', stance: 'supports', weight: 0.65, summary: 'League-wide playoff minutes data supports the thesis directionally.', timestamp: hoursAgo(6) },
  { id: 'ev-2-4', clusterId: 'cluster-2', sourceId: 'src-15', signalId: 'signal-2-3', stance: 'contradicts', weight: 0.35, summary: 'Vegas Insider analysis suggests coaching rotations may cap guard minutes in blowout scenarios.', timestamp: hoursAgo(4) },

  // cluster-3
  { id: 'ev-3-1', clusterId: 'cluster-3', sourceId: 'src-9', signalId: 'signal-3-1', stance: 'supports', weight: 0.58, summary: 'Two independent beat reporters align on lineup change. Medium reliability.', timestamp: minutesAgo(90) },
  { id: 'ev-3-2', clusterId: 'cluster-3', sourceId: 'src-10', signalId: 'signal-3-2', stance: 'supports', weight: 0.25, summary: 'Social aggregation consistent with beat reporters but adds no unique information.', timestamp: minutesAgo(60) },
  { id: 'ev-3-3', clusterId: 'cluster-3', sourceId: 'src-4', signalId: 'signal-3-3', stance: 'contradicts', weight: 0.78, summary: 'Pinnacle not moving suggests sharp money is not convinced. Strong counter-signal.', timestamp: minutesAgo(45) },
  { id: 'ev-3-4', clusterId: 'cluster-3', sourceId: 'src-7', signalId: 'signal-3-4', stance: 'neutral', weight: 0.45, summary: 'Partial market adjustment is ambiguous — could reflect social noise rather than conviction.', timestamp: minutesAgo(30) },

  // cluster-4
  { id: 'ev-4-1', clusterId: 'cluster-4', sourceId: 'src-8', signalId: 'signal-4-1', stance: 'supports', weight: 0.82, summary: 'Direct coaching quotes provide strong evidence of intentional pace shift.', timestamp: hoursAgo(5) },
  { id: 'ev-4-2', clusterId: 'cluster-4', sourceId: 'src-13', signalId: 'signal-4-2', stance: 'supports', weight: 0.90, summary: 'Internal model quantifies the expected scoring impact with high confidence.', timestamp: hoursAgo(3) },
  { id: 'ev-4-3', clusterId: 'cluster-4', sourceId: 'src-4', signalId: 'signal-4-3', stance: 'supports', weight: 0.72, summary: 'Stale Pinnacle line confirms the thesis — market has not yet incorporated pace data.', timestamp: hoursAgo(2) },
  { id: 'ev-4-4', clusterId: 'cluster-4', sourceId: 'src-10', signalId: 'signal-4-2', stance: 'contradicts', weight: 0.18, summary: 'Reddit poster argues MIL will push pace regardless of BOS approach. Speculative.', timestamp: hoursAgo(1) },

  // cluster-5
  { id: 'ev-5-1', clusterId: 'cluster-5', sourceId: 'src-13', signalId: 'signal-5-1', stance: 'supports', weight: 0.85, summary: 'Internal model series price is well-calibrated historically. 14-point divergence is significant.', timestamp: hoursAgo(6) },
  { id: 'ev-5-2', clusterId: 'cluster-5', sourceId: 'src-5', signalId: 'signal-5-2', stance: 'contradicts', weight: 0.75, summary: 'Consensus market disagrees — implies market has information or weighting model lacks.', timestamp: hoursAgo(5) },
  { id: 'ev-5-3', clusterId: 'cluster-5', sourceId: 'src-9', signalId: 'signal-5-3', stance: 'neutral', weight: 0.40, summary: 'Rehab video is encouraging but not conclusive on return timeline.', timestamp: hoursAgo(4) },

  // cluster-6
  { id: 'ev-6-1', clusterId: 'cluster-6', sourceId: 'src-3', signalId: 'signal-6-1', stance: 'supports', weight: 0.92, summary: 'Official injury report is the gold standard. QB is genuinely questionable.', timestamp: hoursAgo(4) },
  { id: 'ev-6-2', clusterId: 'cluster-6', sourceId: 'src-9', signalId: 'signal-6-2', stance: 'supports', weight: 0.55, summary: 'Limited practice participation supports concern about availability.', timestamp: hoursAgo(3) },
  { id: 'ev-6-3', clusterId: 'cluster-6', sourceId: 'src-7', signalId: 'signal-6-3', stance: 'contradicts', weight: 0.45, summary: 'Conflicting practice reports inject uncertainty — one reporter saw full participation.', timestamp: hoursAgo(2) },
  { id: 'ev-6-4', clusterId: 'cluster-6', sourceId: 'src-14', signalId: 'signal-6-4', stance: 'supports', weight: 0.82, summary: 'Absence of backup QB pricing confirms prop market has not adjusted for possibility.', timestamp: minutesAgo(45) },

  // cluster-7
  { id: 'ev-7-1', clusterId: 'cluster-7', sourceId: 'src-13', signalId: 'signal-7-1', stance: 'supports', weight: 0.90, summary: 'NOAA forecast is highly reliable for game-time weather projection at this lead time.', timestamp: hoursAgo(4) },
  { id: 'ev-7-2', clusterId: 'cluster-7', sourceId: 'src-13', signalId: 'signal-7-2', stance: 'supports', weight: 0.88, summary: 'Historical data strongly supports scoring reduction under these wind conditions.', timestamp: hoursAgo(3) },
  { id: 'ev-7-3', clusterId: 'cluster-7', sourceId: 'src-15', signalId: 'signal-7-3', stance: 'supports', weight: 0.65, summary: 'Unchanged totals at major books confirm market has not priced in weather data.', timestamp: hoursAgo(2) },

  // cluster-8
  { id: 'ev-8-1', clusterId: 'cluster-8', sourceId: 'src-14', signalId: 'signal-8-1', stance: 'supports', weight: 0.80, summary: 'Sharp money divergence pattern is well-established and typically resolves toward sharp side.', timestamp: hoursAgo(6) },
  { id: 'ev-8-2', clusterId: 'cluster-8', sourceId: 'src-5', signalId: 'signal-8-2', stance: 'supports', weight: 0.70, summary: 'Public percentage confirms one-sided public action creating the divergence.', timestamp: hoursAgo(5) },
  { id: 'ev-8-3', clusterId: 'cluster-8', sourceId: 'src-10', signalId: 'signal-8-3', stance: 'neutral', weight: 0.15, summary: 'Reddit injury rumor is unverified. Could explain sharp action but too unreliable to weight.', timestamp: hoursAgo(4) },
  { id: 'ev-8-4', clusterId: 'cluster-8', sourceId: 'src-7', signalId: 'signal-8-2', stance: 'contradicts', weight: 0.40, summary: 'Action Network notes that similar sharp-public patterns have false positive rate of ~35%.', timestamp: hoursAgo(3) },

  // cluster-9
  { id: 'ev-9-1', clusterId: 'cluster-9', sourceId: 'src-3', signalId: 'signal-9-1', stance: 'supports', weight: 0.90, summary: 'Official transaction confirms OC change. Impact is the uncertain part, not the event.', timestamp: hoursAgo(18) },
  { id: 'ev-9-2', clusterId: 'cluster-9', sourceId: 'src-8', signalId: 'signal-9-2', stance: 'supports', weight: 0.72, summary: 'Scheme change analysis is directionally sound but based on limited interim OC data.', timestamp: hoursAgo(12) },
  { id: 'ev-9-3', clusterId: 'cluster-9', sourceId: 'src-15', signalId: 'signal-9-3', stance: 'neutral', weight: 0.50, summary: 'Unchanged props could indicate market skepticism about scheme impact or simply slow repricing.', timestamp: hoursAgo(8) },

  // cluster-10
  { id: 'ev-10-1', clusterId: 'cluster-10', sourceId: 'src-13', signalId: 'signal-10-1', stance: 'supports', weight: 0.95, summary: 'BLS data is the definitive source. Strong beat materially shifts rate path outlook.', timestamp: hoursAgo(3) },
  { id: 'ev-10-2', clusterId: 'cluster-10', sourceId: 'src-11', signalId: 'signal-10-2', stance: 'contradicts', weight: 0.55, summary: 'Polymarket stability contradicts the thesis — either market knows something or is slow.', timestamp: hoursAgo(2) },
  { id: 'ev-10-3', clusterId: 'cluster-10', sourceId: 'src-6', signalId: 'signal-10-3', stance: 'supports', weight: 0.82, summary: 'Betfair institutional flow confirms smart money is repricing rate path.', timestamp: hoursAgo(1) },
  { id: 'ev-10-4', clusterId: 'cluster-10', sourceId: 'src-8', signalId: 'signal-10-4', stance: 'supports', weight: 0.78, summary: 'Fed governor commentary reinforces hawkish interpretation of data.', timestamp: minutesAgo(45) },

  // cluster-11
  { id: 'ev-11-1', clusterId: 'cluster-11', sourceId: 'src-8', signalId: 'signal-11-1', stance: 'supports', weight: 0.65, summary: 'YouGov poll supports Party A narrative but is only one data point.', timestamp: hoursAgo(10) },
  { id: 'ev-11-2', clusterId: 'cluster-11', sourceId: 'src-7', signalId: 'signal-11-2', stance: 'contradicts', weight: 0.60, summary: 'Survation poll contradicts the magnitude of the YouGov lead.', timestamp: hoursAgo(8) },
  { id: 'ev-11-3', clusterId: 'cluster-11', sourceId: 'src-7', signalId: 'signal-11-3', stance: 'contradicts', weight: 0.65, summary: 'Redfield poll directly contradicts both other polls with Party B gains.', timestamp: hoursAgo(6) },
  { id: 'ev-11-4', clusterId: 'cluster-11', sourceId: 'src-11', signalId: 'signal-11-4', stance: 'neutral', weight: 0.45, summary: 'Volume spike reflects uncertainty, not directional conviction.', timestamp: hoursAgo(4) },

  // cluster-12
  { id: 'ev-12-1', clusterId: 'cluster-12', sourceId: 'src-8', signalId: 'signal-12-1', stance: 'supports', weight: 0.78, summary: 'Legal analysis from credible source raises legitimate resolution risk.', timestamp: hoursAgo(6) },
  { id: 'ev-12-2', clusterId: 'cluster-12', sourceId: 'src-11', signalId: 'signal-12-2', stance: 'supports', weight: 0.72, summary: 'Market divergence between signing and implementation confirms ambiguity is priced unevenly.', timestamp: hoursAgo(3) },
  { id: 'ev-12-3', clusterId: 'cluster-12', sourceId: 'src-9', signalId: 'signal-12-3', stance: 'contradicts', weight: 0.42, summary: 'WH reporter suggests signing is imminent, which would reduce timing risk.', timestamp: hoursAgo(1) },

  // cluster-13
  { id: 'ev-13-1', clusterId: 'cluster-13', sourceId: 'src-9', signalId: 'signal-13-1', stance: 'supports', weight: 0.35, summary: 'Social media surge is real but historically poor predictor of primary outcomes.', timestamp: hoursAgo(12) },
  { id: 'ev-13-2', clusterId: 'cluster-13', sourceId: 'src-10', signalId: 'signal-13-2', stance: 'contradicts', weight: 0.25, summary: 'Manipulation concerns further undermine the legitimacy of the price signal.', timestamp: hoursAgo(8) },
  { id: 'ev-13-3', clusterId: 'cluster-13', sourceId: 'src-12', signalId: 'signal-13-3', stance: 'neutral', weight: 0.50, summary: 'Volume spike without polling support is inconclusive — could be noise or early signal.', timestamp: hoursAgo(5) },

  // cluster-14
  { id: 'ev-14-1', clusterId: 'cluster-14', sourceId: 'src-6', signalId: 'signal-14-1', stance: 'supports', weight: 0.88, summary: 'Brent crude price action is confirmed and significant. Supply disruption is verified.', timestamp: hoursAgo(2) },
  { id: 'ev-14-2', clusterId: 'cluster-14', sourceId: 'src-13', signalId: 'signal-14-2', stance: 'supports', weight: 0.92, summary: 'Internal model correctly identifies cascading exposure paths across correlated markets.', timestamp: hoursAgo(1.5) },
  { id: 'ev-14-3', clusterId: 'cluster-14', sourceId: 'src-7', signalId: 'signal-14-3', stance: 'supports', weight: 0.68, summary: 'Gasoline market lag is observable and actionable.', timestamp: hoursAgo(1) },
  { id: 'ev-14-4', clusterId: 'cluster-14', sourceId: 'src-11', signalId: 'signal-14-4', stance: 'neutral', weight: 0.50, summary: 'Inflation market stability could reflect rational discounting of temporary shock or simply lag.', timestamp: minutesAgo(30) },

  // cluster-15
  { id: 'ev-15-1', clusterId: 'cluster-15', sourceId: 'src-11', signalId: 'signal-15-1', stance: 'supports', weight: 0.72, summary: 'Approval market elevation despite price weakness confirms correlation breakdown.', timestamp: hoursAgo(6) },
  { id: 'ev-15-2', clusterId: 'cluster-15', sourceId: 'src-6', signalId: 'signal-15-2', stance: 'supports', weight: 0.78, summary: 'BTC price drop is material and historically would have moved approval market.', timestamp: hoursAgo(4) },
  { id: 'ev-15-3', clusterId: 'cluster-15', sourceId: 'src-13', signalId: 'signal-15-3', stance: 'supports', weight: 0.85, summary: 'Quantitative correlation breakdown from 0.72 to 0.31 is statistically significant.', timestamp: hoursAgo(3) },

  // cluster-16
  { id: 'ev-16-1', clusterId: 'cluster-16', sourceId: 'src-13', signalId: 'signal-16-1', stance: 'supports', weight: 0.82, summary: 'Implied vol below historical average is a quantifiable observation. Whether it matters depends on realized vol.', timestamp: hoursAgo(12) },
  { id: 'ev-16-2', clusterId: 'cluster-16', sourceId: 'src-8', signalId: 'signal-16-2', stance: 'supports', weight: 0.60, summary: 'Regulatory headwinds are real but their timing impact on this earnings cycle is uncertain.', timestamp: hoursAgo(10) },
  { id: 'ev-16-3', clusterId: 'cluster-16', sourceId: 'src-15', signalId: 'signal-16-3', stance: 'neutral', weight: 0.40, summary: 'Low volume could mean complacency or simply that the market is correctly priced.', timestamp: hoursAgo(8) },
]

// ---------------------------------------------------------------------------
// Exposure Nodes (~30)
// ---------------------------------------------------------------------------

const mockExposure: ExposureNode[] = [
  // cluster-1
  { id: 'exp-1-1', clusterId: 'cluster-1', marketId: 'market-1-1', exposureType: 'main', severity: 72, direction: 'short' },
  { id: 'exp-1-2', clusterId: 'cluster-1', marketId: 'market-1-2', exposureType: 'prop', severity: 85, direction: 'long' },
  { id: 'exp-1-3', clusterId: 'cluster-1', marketId: 'market-1-3', exposureType: 'parlay', severity: 90, direction: 'mixed' },

  // cluster-2
  { id: 'exp-2-1', clusterId: 'cluster-2', marketId: 'market-2-1', exposureType: 'prop', severity: 78, direction: 'long' },
  { id: 'exp-2-2', clusterId: 'cluster-2', marketId: 'market-2-2', exposureType: 'prop', severity: 82, direction: 'long' },

  // cluster-3
  { id: 'exp-3-1', clusterId: 'cluster-3', marketId: 'market-3-1', exposureType: 'main', severity: 45, direction: 'short' },

  // cluster-4
  { id: 'exp-4-1', clusterId: 'cluster-4', marketId: 'market-4-1', exposureType: 'main', severity: 68, direction: 'long' },
  { id: 'exp-4-2', clusterId: 'cluster-4', marketId: 'market-4-2', exposureType: 'derivative', severity: 55, direction: 'long' },

  // cluster-5
  { id: 'exp-5-1', clusterId: 'cluster-5', marketId: 'market-5-1', exposureType: 'main', severity: 38, direction: 'short' },

  // cluster-6
  { id: 'exp-6-1', clusterId: 'cluster-6', marketId: 'market-6-1', exposureType: 'main', severity: 88, direction: 'short' },
  { id: 'exp-6-2', clusterId: 'cluster-6', marketId: 'market-6-2', exposureType: 'prop', severity: 92, direction: 'long' },
  { id: 'exp-6-3', clusterId: 'cluster-6', marketId: 'market-6-3', exposureType: 'main', severity: 75, direction: 'mixed' },

  // cluster-7
  { id: 'exp-7-1', clusterId: 'cluster-7', marketId: 'market-7-1', exposureType: 'main', severity: 58, direction: 'long' },

  // cluster-8
  { id: 'exp-8-1', clusterId: 'cluster-8', marketId: 'market-8-1', exposureType: 'main', severity: 48, direction: 'short' },
  { id: 'exp-8-2', clusterId: 'cluster-8', marketId: 'market-8-2', exposureType: 'main', severity: 42, direction: 'short' },

  // cluster-9
  { id: 'exp-9-1', clusterId: 'cluster-9', marketId: 'market-9-1', exposureType: 'main', severity: 35, direction: 'mixed' },

  // cluster-10
  { id: 'exp-10-1', clusterId: 'cluster-10', marketId: 'market-10-1', exposureType: 'main', severity: 82, direction: 'long' },
  { id: 'exp-10-2', clusterId: 'cluster-10', marketId: 'market-10-2', exposureType: 'derivative', severity: 78, direction: 'long' },

  // cluster-11
  { id: 'exp-11-1', clusterId: 'cluster-11', marketId: 'market-11-1', exposureType: 'main', severity: 62, direction: 'mixed' },
  { id: 'exp-11-2', clusterId: 'cluster-11', marketId: 'market-11-2', exposureType: 'derivative', severity: 58, direction: 'mixed' },

  // cluster-12
  { id: 'exp-12-1', clusterId: 'cluster-12', marketId: 'market-12-1', exposureType: 'main', severity: 55, direction: 'long' },

  // cluster-13
  { id: 'exp-13-1', clusterId: 'cluster-13', marketId: 'market-13-1', exposureType: 'main', severity: 28, direction: 'long' },

  // cluster-14
  { id: 'exp-14-1', clusterId: 'cluster-14', marketId: 'market-14-1', exposureType: 'main', severity: 85, direction: 'short' },
  { id: 'exp-14-2', clusterId: 'cluster-14', marketId: 'market-14-2', exposureType: 'derivative', severity: 78, direction: 'short' },
  { id: 'exp-14-3', clusterId: 'cluster-14', marketId: 'market-14-3', exposureType: 'derivative', severity: 72, direction: 'mixed' },

  // cluster-15
  { id: 'exp-15-1', clusterId: 'cluster-15', marketId: 'market-15-1', exposureType: 'main', severity: 45, direction: 'long' },
  { id: 'exp-15-2', clusterId: 'cluster-15', marketId: 'market-15-2', exposureType: 'derivative', severity: 38, direction: 'long' },

  // cluster-16
  { id: 'exp-16-1', clusterId: 'cluster-16', marketId: 'market-16-1', exposureType: 'main', severity: 32, direction: 'mixed' },
]

// ---------------------------------------------------------------------------
// Review Items (16)
// ---------------------------------------------------------------------------

const mockReviewItems: ReviewItem[] = [
  { id: 'review-1', clusterId: 'cluster-1', assignedTo: 'jchen', priority: 'critical', recommendation: 'review_now', status: 'reviewing', createdAt: hoursAgo(2), updatedAt: minutesAgo(15) },
  { id: 'review-2', clusterId: 'cluster-2', assignedTo: 'agarcia', priority: 'high', recommendation: 'limit', status: 'assigned', createdAt: hoursAgo(3), updatedAt: hoursAgo(1) },
  { id: 'review-3', clusterId: 'cluster-3', priority: 'medium', recommendation: 'monitor', status: 'unassigned', createdAt: hoursAgo(2), updatedAt: minutesAgo(30) },
  { id: 'review-4', clusterId: 'cluster-4', assignedTo: 'mwilliams', priority: 'high', recommendation: 'reprice', status: 'reviewing', createdAt: hoursAgo(4), updatedAt: hoursAgo(1) },
  { id: 'review-5', clusterId: 'cluster-5', priority: 'medium', recommendation: 'monitor', status: 'unassigned', createdAt: hoursAgo(8), updatedAt: hoursAgo(3) },
  { id: 'review-6', clusterId: 'cluster-6', assignedTo: 'jchen', priority: 'critical', recommendation: 'review_now', status: 'assigned', createdAt: hoursAgo(2), updatedAt: minutesAgo(20) },
  { id: 'review-7', clusterId: 'cluster-7', assignedTo: 'agarcia', priority: 'high', recommendation: 'reprice', status: 'reviewing', createdAt: hoursAgo(5), updatedAt: hoursAgo(2) },
  { id: 'review-8', clusterId: 'cluster-8', priority: 'low', recommendation: 'monitor', status: 'unassigned', createdAt: hoursAgo(8), updatedAt: hoursAgo(4) },
  { id: 'review-9', clusterId: 'cluster-9', priority: 'low', recommendation: 'no_action', status: 'dismissed', createdAt: hoursAgo(16), updatedAt: hoursAgo(6) },
  { id: 'review-10', clusterId: 'cluster-10', assignedTo: 'mwilliams', priority: 'critical', recommendation: 'escalate', status: 'reviewing', createdAt: hoursAgo(2), updatedAt: minutesAgo(15) },
  { id: 'review-11', clusterId: 'cluster-11', priority: 'medium', recommendation: 'no_action', status: 'unassigned', createdAt: hoursAgo(10), updatedAt: hoursAgo(2) },
  { id: 'review-12', clusterId: 'cluster-12', assignedTo: 'agarcia', priority: 'medium', recommendation: 'widen', status: 'assigned', createdAt: hoursAgo(6), updatedAt: hoursAgo(1) },
  { id: 'review-13', clusterId: 'cluster-13', priority: 'low', recommendation: 'no_action', status: 'resolved', createdAt: hoursAgo(18), updatedAt: hoursAgo(5) },
  { id: 'review-14', clusterId: 'cluster-14', assignedTo: 'jchen', priority: 'critical', recommendation: 'limit', status: 'reviewing', createdAt: hoursAgo(1.5), updatedAt: minutesAgo(10) },
  { id: 'review-15', clusterId: 'cluster-15', priority: 'medium', recommendation: 'monitor', status: 'unassigned', createdAt: hoursAgo(12), updatedAt: hoursAgo(3) },
  { id: 'review-16', clusterId: 'cluster-16', assignedTo: 'mwilliams', priority: 'low', recommendation: 'no_action', status: 'resolved', createdAt: hoursAgo(20), updatedAt: hoursAgo(8) },
]

// ---------------------------------------------------------------------------
// Alerts (20)
// ---------------------------------------------------------------------------

const mockAlerts: Alert[] = [
  { id: 'alert-1', clusterId: 'cluster-1', type: 'stale_line', severity: 'critical', title: 'Player props stale after injury confirmation', body: 'Brown player prop markets have not adjusted 90 minutes after official OUT designation. Exposure concentration in SGP derivatives.', isRead: false, createdAt: minutesAgo(60) },
  { id: 'alert-2', clusterId: 'cluster-1', type: 'exposure_threshold', severity: 'high', title: 'SGP exposure exceeds threshold', body: 'Same-game parlay derivative exposure on BOS game exceeds risk threshold following lineup change.', isRead: false, createdAt: minutesAgo(45) },
  { id: 'alert-3', clusterId: 'cluster-2', type: 'edge_spike', severity: 'high', title: 'Correlated prop edge expanding', body: 'Guard minutes projection creates expanding edge across 3 linked prop markets without corresponding limit adjustment.', isRead: false, createdAt: hoursAgo(1) },
  { id: 'alert-4', clusterId: 'cluster-3', type: 'trust_collapse', severity: 'medium', title: 'Trust score below threshold on lineup cluster', body: 'Cluster trust at 48 driven by reliance on social signals without official confirmation. Consider waiting.', isRead: true, createdAt: minutesAgo(40) },
  { id: 'alert-5', clusterId: 'cluster-4', type: 'stale_line', severity: 'high', title: 'BOS/MIL total stale vs pace model', body: 'Game total 218.5 diverges 7.2 points from pace-adjusted model projection. No market movement detected.', isRead: false, createdAt: hoursAgo(2) },
  { id: 'alert-6', clusterId: 'cluster-5', type: 'contradiction_spike', severity: 'medium', title: 'Model-market divergence on DAL/OKC series', body: 'Internal model and market consensus differ by 14 percentage points on series outcome. Driven by injury return assumptions.', isRead: true, createdAt: hoursAgo(4) },
  { id: 'alert-7', clusterId: 'cluster-6', type: 'status_change', severity: 'critical', title: 'QB availability — status escalated', body: 'Conflicting practice reports elevate uncertainty. Prop markets have zero backup QB pricing. Immediate desk review required.', isRead: false, createdAt: minutesAgo(25) },
  { id: 'alert-8', clusterId: 'cluster-6', type: 'exposure_threshold', severity: 'critical', title: 'SNF prop exposure unhedged', body: 'Pass yards and TD prop exposure is fully unhedged against backup QB scenario. Exposure sensitivity at 91.', isRead: false, createdAt: minutesAgo(15) },
  { id: 'alert-9', clusterId: 'cluster-7', type: 'stale_line', severity: 'high', title: 'Weather impact not reflected in DEN/BUF total', body: 'NOAA projects 25+ mph winds. Historical model shows 15-20% scoring reduction. Total unchanged at 44.5.', isRead: false, createdAt: hoursAgo(2) },
  { id: 'alert-10', clusterId: 'cluster-8', type: 'edge_spike', severity: 'medium', title: 'Sharp-public divergence on TNF', body: 'Line moved 1.5 points against 72% public money. Pattern is typical but no catalyst identified.', isRead: true, createdAt: hoursAgo(5) },
  { id: 'alert-11', clusterId: 'cluster-10', type: 'confidence_upgrade', severity: 'critical', title: 'Fed rate cut narrative contradicted by data', body: 'Strong jobs report materially shifts rate path. Prediction markets anchored to prior narrative. Escalation recommended.', isRead: false, createdAt: hoursAgo(2) },
  { id: 'alert-12', clusterId: 'cluster-10', type: 'stale_line', severity: 'high', title: 'Polymarket rate cut pricing stale', body: 'June rate cut at 62% despite employment data contradicting the cut thesis. Institutional flow has repriced.', isRead: false, createdAt: minutesAgo(30) },
  { id: 'alert-13', clusterId: 'cluster-11', type: 'contradiction_spike', severity: 'high', title: 'UK polling divergence at maximum', body: 'Three polls show directionally opposing results. Contradiction score at 78. Market fragility elevated.', isRead: false, createdAt: hoursAgo(3) },
  { id: 'alert-14', clusterId: 'cluster-12', type: 'review_sla', severity: 'medium', title: 'Resolution ambiguity review pending', body: 'Executive order timing market has unresolved settlement criteria ambiguity. Legal review recommended.', isRead: true, createdAt: hoursAgo(4) },
  { id: 'alert-15', clusterId: 'cluster-13', type: 'trust_collapse', severity: 'low', title: 'Social-driven nomination surge lacks fundamentals', body: 'Price movement driven entirely by social sentiment without institutional polling support. Trust at 35.', isRead: true, createdAt: hoursAgo(6) },
  { id: 'alert-16', clusterId: 'cluster-14', type: 'exposure_threshold', severity: 'critical', title: 'Cross-market oil shock exposure', body: 'Cascading exposure identified across energy, transport, and inflation markets. Combined severity warrants immediate review.', isRead: false, createdAt: minutesAgo(20) },
  { id: 'alert-17', clusterId: 'cluster-14', type: 'edge_spike', severity: 'high', title: 'Gasoline price market lag', body: 'Gasoline event markets have not adjusted to 8% crude oil spike. Repricing gap is widening.', isRead: false, createdAt: minutesAgo(15) },
  { id: 'alert-18', clusterId: 'cluster-15', type: 'contradiction_spike', severity: 'medium', title: 'BTC/ETF correlation breakdown', body: 'Historical correlation between BTC price and ETF approval market has dropped from 0.72 to 0.31. Stale pricing possible.', isRead: true, createdAt: hoursAgo(3) },
  { id: 'alert-19', clusterId: 'cluster-16', type: 'edge_spike', severity: 'low', title: 'Tech earnings vol below historical avg', body: 'Implied volatility at 18% vs 24% historical average. Potential underpricing of earnings uncertainty.', isRead: true, createdAt: hoursAgo(10) },
  { id: 'alert-20', clusterId: 'cluster-4', type: 'status_change', severity: 'high', title: 'BOS/MIL cluster elevated to REVIEW NOW', body: 'Pace shift evidence density increased. Composite scoring now warrants desk review.', isRead: false, createdAt: hoursAgo(1.5) },
]

// ---------------------------------------------------------------------------
// Audit Records (128 = 8 engines x 16 clusters)
// ---------------------------------------------------------------------------

type EngineActions = Record<string, { action: string; reason: string }>

const engineTemplates: Record<number, EngineActions> = {
  1: {
    mercury: { action: 'Normalized 6 incoming signals across 3 source classes', reason: 'Injury, status, and movement signals ingested from ESPN, NBA Wire, and Pinnacle' },
    meteor: { action: 'Formed injury-market lag cluster linking 3 markets', reason: 'Detected unresponsive player prop and SGP markets after official injury confirmation' },
    comet: { action: 'Reconstructed catalyst chain from injury confirmation to market lag', reason: 'Mapped shootaround absence -> official OUT -> spread adjust -> prop lag sequence' },
    nebula: { action: 'Assigned high confidence with low fragility based on evidence density', reason: 'Elite-tier source confirmation with 4 supporting evidence items and 1 weak contradiction' },
    pulsar: { action: 'Detected 1 low-weight contradictory signal from social source', reason: 'Reddit claim of precautionary rest conflicts with official designation' },
    quasar: { action: 'Elevated vulnerability score to 82 based on market sensitivity analysis', reason: 'SGP and prop exposure concentrations amplify vulnerability beyond spread-only assessment' },
    aurora: { action: 'Set status to REVIEW NOW based on composite scoring', reason: 'Vulnerability 82 + urgency 78 + confidence 85 exceed review threshold' },
    heimdall: { action: 'Assigned trust 88 — high source diversity with elite-tier confirmation', reason: '3 source classes contributing; 2 elite-tier official sources anchor trust' },
  },
  2: {
    mercury: { action: 'Normalized 5 incoming signals across 3 source classes', reason: 'Model, analytics, and news signals processed for guard minutes projection' },
    meteor: { action: 'Formed correlated prop cluster affecting 3 linked markets', reason: 'Points, assists, and threes props identified as insufficiently correlated' },
    comet: { action: 'Traced catalyst path from overtime probability to minutes expansion', reason: 'Series OT probability drives minutes which drives correlated prop exposure' },
    nebula: { action: 'Assigned moderate confidence with elevated fragility', reason: 'Strong model support but projection depends on series going to overtime' },
    pulsar: { action: 'Identified 1 contradictory signal on coaching rotation caps', reason: 'Analytics source suggests coaching may limit minutes even in OT scenarios' },
    quasar: { action: 'Set vulnerability to 71 based on prop correlation sensitivity', reason: 'Correlated prop exposure creates compounding risk beyond individual market assessment' },
    aurora: { action: 'Set status to MONITOR CLOSELY with limit recommendation', reason: 'Exposure sensitivity 83 warrants close monitoring; limit reduction advised' },
    heimdall: { action: 'Assigned trust 72 — solid model backing, limited external confirmation', reason: 'Internal model is primary driver; external sources provide directional support only' },
  },
  3: {
    mercury: { action: 'Normalized 4 incoming signals across 3 source classes', reason: 'Social, market, and news signals ingested for lineup speculation' },
    meteor: { action: 'Grouped lineup signals with partial market reaction', reason: 'Connected beat reporter rumors with observed total shift at two books' },
    comet: { action: 'Mapped social rumor propagation to partial market adjustment', reason: 'Timeline shows social -> Reddit -> soft market move without official trigger' },
    nebula: { action: 'Assigned low confidence due to missing official confirmation', reason: 'Social consensus alone insufficient for high confidence in absence of official source' },
    pulsar: { action: 'Flagged high contradiction — Pinnacle unmoved against social consensus', reason: 'Sharp market stability directly contradicts beat reporter lineup change claims' },
    quasar: { action: 'Set vulnerability to 64 reflecting mixed signal quality', reason: 'Moderate vulnerability driven by potential for sudden official confirmation' },
    aurora: { action: 'Set status to MONITOR CLOSELY pending official confirmation', reason: 'Cannot escalate without elite-tier source; must wait for official lineup release' },
    heimdall: { action: 'Assigned trust 48 — social-dependent cluster lacks elite anchor', reason: 'No official or elite-tier source in the signal set; trust capped at medium' },
  },
  4: {
    mercury: { action: 'Normalized 4 incoming signals across 3 source classes', reason: 'News, model, and market signals processed for pace shift analysis' },
    meteor: { action: 'Formed pace-total cluster linking game total and half total', reason: 'Connected coaching comments with model projection and stale market line' },
    comet: { action: 'Reconstructed catalyst from coaching quotes to model projection gap', reason: 'Practice comments -> scheme analysis -> model recalculation -> stale line identification' },
    nebula: { action: 'Assigned high confidence based on coaching quote directness', reason: 'Direct quotes from head coach provide strong evidence for intentional pace change' },
    pulsar: { action: 'Detected 1 weak contradiction from social source', reason: 'Reddit speculation about MIL forcing pace conflicts with BOS coaching intention' },
    quasar: { action: 'Elevated vulnerability to 77 based on 7.2-point model divergence', reason: 'Large gap between model projection and market line creates significant vulnerability' },
    aurora: { action: 'Set status to REVIEW NOW with reprice recommendation', reason: 'Model divergence magnitude and coaching evidence density justify immediate reprice review' },
    heimdall: { action: 'Assigned trust 79 — strong news source with model corroboration', reason: 'Athletic coaching quotes corroborated by internal model; solid multi-source foundation' },
  },
  5: {
    mercury: { action: 'Normalized 3 incoming signals across 3 source classes', reason: 'Model, market, and social signals processed for series price divergence' },
    meteor: { action: 'Formed model-market divergence cluster on series pricing', reason: 'Identified 14-point probability gap between internal model and consensus market' },
    comet: { action: 'Traced divergence to differing injury return assumptions', reason: 'Model incorporates accelerated return timeline that market has not adopted' },
    nebula: { action: 'Assigned low confidence due to high assumption sensitivity', reason: 'Thesis depends on injury return timing — a single update could invalidate or confirm' },
    pulsar: { action: 'Flagged high contradiction between model and consensus market', reason: 'Contradiction score 72 reflects fundamental disagreement on key input variable' },
    quasar: { action: 'Set vulnerability to 55 reflecting moderate exposure', reason: 'Series market is lower-volume with limited derivative exposure' },
    aurora: { action: 'Set status to HOLD pending injury update clarity', reason: 'Cannot act on model divergence until injury return timeline crystallizes' },
    heimdall: { action: 'Assigned trust 56 — model is strong but market disagreement is meaningful', reason: 'Internal model reliability is high, but consensus market has independent information value' },
  },
  6: {
    mercury: { action: 'Normalized 6 incoming signals across 4 source classes', reason: 'Official, social, news, and analytics signals for QB availability assessment' },
    meteor: { action: 'Formed QB availability cluster linking spread, props, and moneyline', reason: 'Connected injury report with practice reports and missing backup QB pricing' },
    comet: { action: 'Mapped ambiguity cascade from conflicting practice reports', reason: 'Official questionable -> limited practice -> conflicting reports -> market uncertainty' },
    nebula: { action: 'Assigned moderate confidence reflecting genuine ambiguity', reason: 'Conflicting practice reports prevent confident determination of game-time status' },
    pulsar: { action: 'Detected 2 contradictory signals on practice participation level', reason: 'Two reporters give differing accounts; cannot resolve without official confirmation' },
    quasar: { action: 'Elevated vulnerability to 86 based on prop exposure gap', reason: 'Zero backup QB prop pricing creates extreme vulnerability if starter is ruled out' },
    aurora: { action: 'Set status to REVIEW NOW based on urgency and exposure', reason: 'Urgency 88 with exposure sensitivity 91 demand immediate desk attention' },
    heimdall: { action: 'Assigned trust 62 — official report anchors but conflicts reduce trust', reason: 'Official injury report is reliable but conflicting beat reporter signals erode overall trust' },
  },
  7: {
    mercury: { action: 'Normalized 3 incoming signals across 2 source classes', reason: 'Model and analytics signals processed for weather impact assessment' },
    meteor: { action: 'Formed weather-total cluster linking game and half totals', reason: 'Connected NOAA forecast with historical scoring model and unchanged market line' },
    comet: { action: 'Traced stale pricing to weather data not yet propagated to books', reason: 'NOAA update -> historical analysis -> implied total gap -> no market reaction' },
    nebula: { action: 'Assigned high confidence based on weather data reliability', reason: 'NOAA forecasts at this lead time are highly accurate; historical scoring model is robust' },
    pulsar: { action: 'No contradictory signals detected', reason: 'All evidence directionally consistent; contradiction score at minimum 18' },
    quasar: { action: 'Set vulnerability to 68 based on total sensitivity', reason: 'Projected 6-7 point total adjustment represents meaningful vulnerability' },
    aurora: { action: 'Set status to MONITOR CLOSELY with reprice recommendation', reason: 'High confidence in weather impact supports proactive reprice ahead of market' },
    heimdall: { action: 'Assigned trust 82 — model-driven with verified external data', reason: 'NOAA data is independently verifiable; internal historical model has strong track record' },
  },
  8: {
    mercury: { action: 'Normalized 4 incoming signals across 3 source classes', reason: 'Analytics, market, and social signals processed for sharp-public divergence' },
    meteor: { action: 'Formed sharp-public divergence cluster across 2 spread markets', reason: 'Identified opposing Pinnacle and retail spread lines as pattern indicator' },
    comet: { action: 'Mapped typical sharp-public pattern without clear catalyst', reason: 'Sharp money movement without identifiable news or injury catalyst' },
    nebula: { action: 'Assigned moderate confidence given pattern recognition', reason: 'Pattern is well-established but 35% historical false positive rate limits confidence' },
    pulsar: { action: 'Flagged unverified Reddit injury rumor as potential catalyst', reason: 'Social rumor could explain sharp action but reliability is extremely low' },
    quasar: { action: 'Set vulnerability to 62 based on standard divergence metrics', reason: 'Standard sharp-public divergence magnitude; no amplifying factors identified' },
    aurora: { action: 'Set status to LOW PRIORITY as monitor-only', reason: 'Pattern alone insufficient for action; await catalyst identification' },
    heimdall: { action: 'Assigned trust 65 — analytics-driven with social noise', reason: 'Sharp money tracker is reliable for pattern detection; social signal is noise' },
  },
  9: {
    mercury: { action: 'Normalized 3 incoming signals across 3 source classes', reason: 'Official, news, and analytics signals for coaching change impact' },
    meteor: { action: 'Formed coaching change cluster linking team total and rush props', reason: 'Connected OC change with projected scheme shift and unchanged prop markets' },
    comet: { action: 'Mapped scheme change expectation to potential prop impact', reason: 'OC firing -> scheme analysis -> projected run-heavy shift -> prop exposure' },
    nebula: { action: 'Assigned low confidence due to limited interim OC sample', reason: 'New play-caller has zero game data; projections are speculative by nature' },
    pulsar: { action: 'No strong contradictions but high uncertainty', reason: 'Signals are directionally consistent but confidence in magnitude is low' },
    quasar: { action: 'Set vulnerability to 59 reflecting moderate uncertainty', reason: 'Prop markets are slow to adjust to scheme changes generally; limited exposure' },
    aurora: { action: 'Set status to LOW PRIORITY with no action recommended', reason: 'Insufficient data to warrant action; monitor through first game under new coordinator' },
    heimdall: { action: 'Assigned trust 58 — official confirmation but uncertain impact', reason: 'OC change is confirmed but downstream market impact is highly speculative' },
  },
  10: {
    mercury: { action: 'Normalized 5 incoming signals across 4 source classes', reason: 'Model, market, exchange, and news signals for rate path assessment' },
    meteor: { action: 'Formed narrative-lag cluster across 3 prediction markets', reason: 'Connected strong jobs data with stale rate cut pricing across Polymarket, PredictIt, Kalshi' },
    comet: { action: 'Reconstructed catalyst chain from employment data to narrative break', reason: 'BLS report -> consensus beat -> institutional repricing -> prediction market lag -> Fed commentary' },
    nebula: { action: 'Assigned high confidence based on data strength and institutional flow', reason: 'BLS data is definitive; Betfair institutional flow confirms smart money is repricing' },
    pulsar: { action: 'Flagged Polymarket stability as potential counter-signal', reason: 'Polymarket not moving could indicate market has discounted the data or is simply slow' },
    quasar: { action: 'Elevated vulnerability to 88 based on narrative fragility', reason: 'Dominant narrative is anchored on stale data; correction potential is high' },
    aurora: { action: 'Set status to REVIEW NOW with escalate recommendation', reason: 'Material data shift contradicting consensus narrative with high exposure warrants escalation' },
    heimdall: { action: 'Assigned trust 76 — strong data source with institutional confirmation', reason: 'BLS data is gold standard; Betfair flow provides institutional confirmation layer' },
  },
  11: {
    mercury: { action: 'Normalized 5 incoming signals across 3 source classes', reason: 'News and market signals processed for UK election polling divergence' },
    meteor: { action: 'Formed polling divergence cluster across 2 election markets', reason: 'Three contradictory polls create maximum uncertainty in election outcome pricing' },
    comet: { action: 'Mapped polling release sequence to market volatility spike', reason: 'YouGov -> Survation -> Redfield -> volume spike -> price oscillation -> partial reversion' },
    nebula: { action: 'Assigned low confidence due to maximum polling contradiction', reason: 'Three polls pointing in three directions makes any directional call low-confidence' },
    pulsar: { action: 'Flagged 3 mutually contradictory polling signals', reason: 'Contradiction score 78 reflects the extreme divergence across major pollsters' },
    quasar: { action: 'Set vulnerability to 74 driven by market fragility', reason: 'High fragility score 82 means market could swing significantly on next poll release' },
    aurora: { action: 'Set status to HOLD until polling convergence', reason: 'No actionable direction; wait for convergence or additional high-quality data' },
    heimdall: { action: 'Assigned trust 42 — conflicting institutional sources undermine trust', reason: 'Individual pollsters are credible but mutual contradiction collapses aggregate trust' },
  },
  12: {
    mercury: { action: 'Normalized 3 incoming signals across 3 source classes', reason: 'News, market, and social signals for executive order timing assessment' },
    meteor: { action: 'Formed resolution ambiguity cluster across 3 event markets', reason: 'Connected signing market, implementation market, and legal analysis divergence' },
    comet: { action: 'Mapped legal risk to settlement window exposure', reason: 'EO signing -> potential injunction -> delayed implementation -> settlement criteria gap' },
    nebula: { action: 'Assigned moderate confidence reflecting legal uncertainty', reason: 'Legal analysis is credible but injunction outcome is inherently unpredictable' },
    pulsar: { action: 'Detected contradiction between legal analysis and WH reporter', reason: 'WH correspondent suggests imminent signing while legal analysis warns of implementation delay' },
    quasar: { action: 'Set vulnerability to 66 based on resolution criteria sensitivity', reason: 'Settlement ambiguity creates binary risk that is difficult to hedge' },
    aurora: { action: 'Set status to MONITOR CLOSELY with widen recommendation', reason: 'Ambiguity warrants wider spreads to protect against adverse resolution outcome' },
    heimdall: { action: 'Assigned trust 60 — mixed source quality with legitimate legal concern', reason: 'Legal analysis from The Athletic carries weight; social WH source is less reliable' },
  },
  13: {
    mercury: { action: 'Normalized 3 incoming signals across 2 source classes', reason: 'Social and market signals processed for primary nomination sentiment surge' },
    meteor: { action: 'Formed social sentiment cluster across 2 prediction markets', reason: 'Connected viral social moment with volume spikes on Polymarket and PredictIt' },
    comet: { action: 'Traced price movement to social media virality without polling trigger', reason: 'Viral moment -> social surge -> prediction market volume -> price spike -> no polling' },
    nebula: { action: 'Assigned low confidence due to absent institutional support', reason: 'No major poll shows candidate above 5%; social momentum alone is historically unreliable' },
    pulsar: { action: 'Flagged manipulation concerns from Reddit analysis', reason: 'Coordinated buying allegations further undermine confidence in organic price discovery' },
    quasar: { action: 'Set vulnerability to 52 reflecting limited exposure', reason: 'Low overall market exposure limits the practical impact of social-driven mispricing' },
    aurora: { action: 'Set status to HOLD — insufficient evidence for action', reason: 'Social sentiment without institutional confirmation does not warrant market adjustment' },
    heimdall: { action: 'Assigned trust 35 — lowest tier, entirely social-driven', reason: 'Zero elite or high-tier sources; entire cluster depends on low-reliability social signals' },
  },
  14: {
    mercury: { action: 'Normalized 5 incoming signals across 4 source classes', reason: 'Exchange, model, news, and market signals for oil shock cascade assessment' },
    meteor: { action: 'Formed cross-market contagion cluster across 3 correlated markets', reason: 'Oil, gasoline, and inflation markets linked through supply disruption event' },
    comet: { action: 'Mapped cascading exposure from oil shock through derivative markets', reason: 'Pipeline disruption -> crude spike -> gasoline lag -> inflation market exposure' },
    nebula: { action: 'Assigned high confidence based on observable price action', reason: 'Crude oil spike is confirmed and measurable; derivative market lag is observable' },
    pulsar: { action: 'Flagged inflation market stability as potential under-reaction', reason: 'Inflation markets not moving could be rational (temporary shock) or slow (repricing needed)' },
    quasar: { action: 'Elevated vulnerability to 79 based on cascading exposure', reason: 'Combined notional across 3 market clusters creates elevated aggregate vulnerability' },
    aurora: { action: 'Set status to REVIEW NOW with limit recommendation', reason: 'Cascading cross-market exposure with confirmed catalyst warrants immediate limit review' },
    heimdall: { action: 'Assigned trust 75 — strong primary signal with model confirmation', reason: 'Betfair exchange data and internal model agree on cascade path; news corroborates lag' },
  },
  15: {
    mercury: { action: 'Normalized 3 incoming signals across 3 source classes', reason: 'Market, exchange, and model signals for BTC/ETF correlation analysis' },
    meteor: { action: 'Formed correlation breakdown cluster across 2 crypto markets', reason: 'Connected ETF approval market with BTC spot price divergence' },
    comet: { action: 'Traced historical correlation breakdown over past week', reason: 'Correlation dropped from 0.72 to 0.31 — BTC down 6% while approval market flat' },
    nebula: { action: 'Assigned moderate confidence in correlation breakdown persistence', reason: 'Statistical breakdown is clear but could revert if fundamental link re-asserts' },
    pulsar: { action: 'Flagged divergence between spot and event market as potential stale pricing', reason: 'Either approval market is correctly decoupled or has failed to process BTC signal' },
    quasar: { action: 'Set vulnerability to 61 reflecting moderate correlation risk', reason: 'If correlation re-asserts, approval market could reprice 8-12 points lower' },
    aurora: { action: 'Set status to MONITOR CLOSELY pending correlation signal', reason: 'Watch for correlation reversion or further decoupling to inform direction' },
    heimdall: { action: 'Assigned trust 55 — quantitative basis with uncertain interpretation', reason: 'Correlation data is objective but whether breakdown persists is a judgment call' },
  },
  16: {
    mercury: { action: 'Normalized 3 incoming signals across 3 source classes', reason: 'Model, news, and analytics signals for tech earnings vol assessment' },
    meteor: { action: 'Formed volatility underpricing cluster across 2 earnings markets', reason: 'Connected low implied vol with regulatory headwinds and historical average gap' },
    comet: { action: 'Mapped earnings season setup to potential repricing catalyst', reason: 'Low implied vol + regulatory risk + geopolitical tension -> potential vol spike on earnings' },
    nebula: { action: 'Assigned moderate confidence in underpricing thesis', reason: 'Historical comparison is valid but markets may be correctly pricing a benign environment' },
    pulsar: { action: 'No direct contradictions but thesis relies on environment assessment', reason: 'Market could be right that headwinds are priced or thesis could be right they are not' },
    quasar: { action: 'Set vulnerability to 56 reflecting limited immediate risk', reason: 'Underpricing is a latent risk that only materializes on actual earnings releases' },
    aurora: { action: 'Set status to LOW PRIORITY with no action recommendation', reason: 'No immediate catalyst; monitor as earnings season approaches' },
    heimdall: { action: 'Assigned trust 70 — solid quantitative basis with model support', reason: 'Implied vs historical vol comparison is objective; interpretation carries moderate uncertainty' },
  },
}

const mockAuditRecords: AuditRecord[] = []
const engines: AuditRecord['engine'][] = ['mercury', 'meteor', 'comet', 'nebula', 'pulsar', 'quasar', 'aurora', 'heimdall']

for (let c = 1; c <= 16; c++) {
  const tpl = engineTemplates[c]
  engines.forEach((engine, i) => {
    const entry = tpl[engine]
    mockAuditRecords.push({
      id: `audit-${c}-${engine}`,
      clusterId: `cluster-${c}`,
      engine,
      action: entry.action,
      reason: entry.reason,
      timestamp: minutesAgo(60 - i * 5 + c * 2),
      traceHash: `0x${c.toString(16).padStart(2, '0')}${engine.slice(0, 4)}${Math.random().toString(36).slice(2, 10)}`,
    })
  })
}

// ---------------------------------------------------------------------------
// Thesis Details Map
// ---------------------------------------------------------------------------

export const mockThesisDetails: Record<string, { recommendationReason: string; trustSummary: string; contradictionSummary: string; timeline: TimelineEvent[] }> = {
  'cluster-1': {
    recommendationReason: 'Review now — high-trust injury confirmation has not fully propagated through linked player prop and derivative markets. Exposure sensitivity elevated due to same-game parlay concentrations.',
    trustSummary: 'Trust is elevated because this cluster is supported by official injury report confirmation from ESPN and NBA Wire, corroborated by beat reporter social signals. Source diversity is strong across 3 source classes with minimal contradiction.',
    contradictionSummary: 'Contradiction pressure is low. One social source suggests the injury may be less severe than reported, but this conflicts with the official designation and carries low weight.',
    timeline: [
      { ts: hoursAgo(4), label: 'Initial social rumor', detail: 'Beat reporter tweets about Brown missing shootaround', kind: 'signal' },
      { ts: hoursAgo(3), label: 'Spread adjusts', detail: 'Game spread moves from -6.5 to -4.5 at Pinnacle', kind: 'market_move' },
      { ts: hoursAgo(2.5), label: 'Official confirmation', detail: 'ESPN injury feed confirms Brown listed out', kind: 'signal' },
      { ts: hoursAgo(2), label: 'Cluster formed', detail: 'METEOR groups injury signals with market lag on props', kind: 'cluster' },
      { ts: hoursAgo(1.5), label: 'Vulnerability elevated', detail: 'QUASAR raises vulnerability to 82 due to prop market exposure', kind: 'alert' },
      { ts: hoursAgo(1), label: 'Status: REVIEW NOW', detail: 'AURORA flags for immediate desk review', kind: 'action' },
    ],
  },
  'cluster-2': {
    recommendationReason: 'Limit exposure — correlated guard props have compounding risk that exceeds individual market assessment. The correlation gap across points, assists, and threes creates aggregate exposure that is not reflected in per-market limits.',
    trustSummary: 'Trust is moderate at 72, anchored by internal model projections and sharp money tracker analytics. External confirmation from The Athletic provides directional support but not precise quantification.',
    contradictionSummary: 'One analytics source argues coaching rotations may cap guard minutes in blowout scenarios, which would dampen the projected minutes expansion. This is a plausible constraint but does not invalidate the core thesis for competitive games.',
    timeline: [
      { ts: hoursAgo(8), label: 'Model run completed', detail: 'Internal model projects 38+ minute average for guards in OT-prone series', kind: 'signal' },
      { ts: hoursAgo(6), label: 'Athletic analysis published', detail: 'League-wide playoff minutes data confirms trend', kind: 'signal' },
      { ts: hoursAgo(3), label: 'Correlation gap flagged', detail: 'Sharp money tracker identifies insufficient prop correlation adjustment', kind: 'alert' },
      { ts: hoursAgo(2), label: 'Cluster formed', detail: 'METEOR links points, assists, and threes props into correlated cluster', kind: 'cluster' },
      { ts: hoursAgo(1), label: 'Limit recommendation issued', detail: 'AURORA recommends limit reduction on correlated props', kind: 'action' },
    ],
  },
  'cluster-3': {
    recommendationReason: 'Monitor only — social consensus points to a lineup change but lacks official confirmation. Pinnacle has not moved, suggesting sharp money is skeptical. Action should wait for the official lineup release.',
    trustSummary: 'Trust is below average at 48, driven entirely by social-tier sources. Two beat reporters agree on the lineup change, but without official confirmation the cluster cannot reach high trust. Pinnacle stability is a meaningful negative signal.',
    contradictionSummary: 'Contradiction is elevated at 61. The key tension is between beat reporter consensus (supporting lineup change) and Pinnacle holding steady (contradicting it). The sharp market often has better information on lineup decisions.',
    timeline: [
      { ts: minutesAgo(90), label: 'Beat reporter tweets', detail: 'Two reporters independently flag expected lineup swap', kind: 'signal' },
      { ts: minutesAgo(60), label: 'Social aggregation', detail: 'Reddit thread compiles social signals pointing to change', kind: 'signal' },
      { ts: minutesAgo(45), label: 'Pinnacle holds', detail: 'Pinnacle spread unchanged — sharp market not convinced', kind: 'market_move' },
      { ts: minutesAgo(30), label: 'Partial soft adjustment', detail: 'Total shifts 1 point at FanDuel and DraftKings', kind: 'market_move' },
      { ts: minutesAgo(25), label: 'Cluster formed', detail: 'METEOR groups social signals with partial market movement', kind: 'cluster' },
    ],
  },
  'cluster-4': {
    recommendationReason: 'Reprice — coaching quotes directly indicate a pace shift and the internal model quantifies a 7.2-point total adjustment. The current line of 218.5 does not reflect the anticipated change to half-court sets.',
    trustSummary: 'Trust is solid at 79, anchored by direct head coach quotes published by The Athletic and corroborated by internal model analysis. The combination of stated coaching intention and quantitative impact modeling provides a strong foundation.',
    contradictionSummary: 'Contradiction is low at 30. Only one weak social source (Reddit) argues Milwaukee will push pace regardless of Boston\'s approach. This is speculative and does not account for the home team\'s ability to control tempo.',
    timeline: [
      { ts: hoursAgo(6), label: 'Practice footage surfaces', detail: 'Film shows BOS running half-court sets extensively in practice', kind: 'signal' },
      { ts: hoursAgo(5), label: 'Coaching quotes published', detail: 'Mazzulla emphasizes half-court execution in post-practice presser', kind: 'signal' },
      { ts: hoursAgo(3), label: 'Model recalculation', detail: 'Internal model projects 211.3 total under half-court scheme', kind: 'signal' },
      { ts: hoursAgo(2), label: 'Stale line flagged', detail: 'Pinnacle total at 218.5 identified as unresponsive to pace data', kind: 'alert' },
      { ts: hoursAgo(1.5), label: 'Cluster elevated', detail: 'AURORA escalates to REVIEW NOW with reprice recommendation', kind: 'action' },
    ],
  },
  'cluster-5': {
    recommendationReason: 'Monitor — the 14-point probability divergence between internal model and market is significant, but the thesis is highly sensitive to a single variable (injury return timeline). No action until that variable crystallizes.',
    trustSummary: 'Trust is moderate at 56. The internal model is well-calibrated historically, but the market is pricing different injury assumptions. Neither side can be confidently favored until the return timeline is clarified.',
    contradictionSummary: 'Contradiction is elevated at 72 because the model and market fundamentally disagree. This is not noise — it reflects a genuine difference in injury return assessment. Beat reporter rehab footage is encouraging but inconclusive.',
    timeline: [
      { ts: hoursAgo(12), label: 'Model divergence detected', detail: 'Internal model assigns 58% to DAL vs 44% market consensus', kind: 'signal' },
      { ts: hoursAgo(6), label: 'Model analysis completed', detail: 'Divergence traced to differing injury return assumptions', kind: 'cluster' },
      { ts: hoursAgo(5), label: 'Market consensus snapshot', detail: 'Consensus tracker confirms OKC -155 across major books', kind: 'market_move' },
      { ts: hoursAgo(4), label: 'Rehab video surfaces', detail: 'Beat reporter posts video of DAL player doing on-court drills', kind: 'signal' },
      { ts: hoursAgo(3), label: 'Status set to HOLD', detail: 'AURORA holds cluster pending injury timeline clarification', kind: 'action' },
    ],
  },
  'cluster-6': {
    recommendationReason: 'Review now — the combination of QB availability ambiguity and zero backup QB prop pricing creates extreme exposure risk. Prop markets must be addressed before game-time status decision.',
    trustSummary: 'Trust is moderate at 62. Official injury report is reliable for the questionable designation, but conflicting practice participation reports from beat reporters reduce certainty about actual game-time availability.',
    contradictionSummary: 'Contradiction at 45 stems from two reporters giving opposing practice participation accounts. One saw limited participation, another described full involvement. This is the core uncertainty the cluster tracks.',
    timeline: [
      { ts: hoursAgo(5), label: 'Injury report released', detail: 'Starting QB listed as questionable with ankle injury', kind: 'signal' },
      { ts: hoursAgo(4), label: 'Official designation', detail: 'NFL transaction wire confirms questionable status', kind: 'signal' },
      { ts: hoursAgo(3), label: 'Practice report — limited', detail: 'Reporter A notes QB was limited, did not throw deep', kind: 'signal' },
      { ts: hoursAgo(2), label: 'Practice report — conflicting', detail: 'Reporter B describes fuller participation than Reporter A', kind: 'signal' },
      { ts: minutesAgo(45), label: 'Backup QB gap flagged', detail: 'Sharp money tracker identifies zero backup QB prop pricing', kind: 'alert' },
      { ts: minutesAgo(20), label: 'Status: REVIEW NOW', detail: 'AURORA flags for immediate review based on exposure sensitivity 91', kind: 'action' },
    ],
  },
  'cluster-7': {
    recommendationReason: 'Reprice — NOAA weather data is highly reliable at this forecast window and historical analysis strongly supports a 15-20% scoring reduction. The total at 44.5 is materially stale.',
    trustSummary: 'Trust is high at 82, built on NOAA weather model data and internal historical scoring analysis. Both sources are objective and verifiable. No reliance on subjective or social signals.',
    contradictionSummary: 'Contradiction is minimal at 18. No credible source contradicts the weather forecast or the historical scoring impact. The only uncertainty is whether this specific game follows the historical pattern, which is always present but manageable.',
    timeline: [
      { ts: hoursAgo(7), label: 'Weather watch initiated', detail: 'Early NOAA models suggest potential adverse conditions for BUF game', kind: 'signal' },
      { ts: hoursAgo(4), label: 'NOAA update', detail: 'Updated forecast: sustained 25-30 mph winds with snow at kickoff', kind: 'signal' },
      { ts: hoursAgo(3), label: 'Historical analysis run', detail: 'Model projects 15-20% scoring reduction under similar conditions', kind: 'signal' },
      { ts: hoursAgo(2), label: 'Stale total flagged', detail: 'Market total at 44.5 vs model implied 37-38. No movement at any book.', kind: 'alert' },
      { ts: hoursAgo(2), label: 'Reprice recommended', detail: 'AURORA sets monitor closely with proactive reprice recommendation', kind: 'action' },
    ],
  },
  'cluster-8': {
    recommendationReason: 'Monitor — the sharp-public divergence is a well-known pattern that typically resolves toward the sharp side, but the 35% historical false positive rate means it is not actionable alone. Watch for a catalyst to emerge.',
    trustSummary: 'Trust is moderate at 65. The sharp money tracker is a reliable pattern identifier, and consensus public percentage data is solid. However, the absence of an identified catalyst reduces conviction.',
    contradictionSummary: 'Contradiction at 55 reflects the sharp-public split itself — 72% of public money disagrees with the direction of sharp action. An unverified Reddit injury rumor could explain the sharp movement but carries near-zero reliability.',
    timeline: [
      { ts: hoursAgo(10), label: 'Opening line set', detail: 'TNF game opened at home team -3.0 with balanced action', kind: 'market_move' },
      { ts: hoursAgo(6), label: 'Sharp action detected', detail: 'Coordinated sharp money begins moving Pinnacle line', kind: 'signal' },
      { ts: hoursAgo(5), label: 'Public loads opposite side', detail: 'Consensus tracker shows 72% public money on home team', kind: 'signal' },
      { ts: hoursAgo(4), label: 'Reddit injury rumor', detail: 'Unverified post claims home team starter seen in walking boot', kind: 'signal' },
      { ts: hoursAgo(3), label: 'Pinnacle at -1.5', detail: 'Line has moved from -3.0 to -1.5 against public money', kind: 'market_move' },
    ],
  },
  'cluster-9': {
    recommendationReason: 'No action — the offensive coordinator change is confirmed, but the downstream impact on markets is too speculative to act on. Limited sample from the new play-caller means any adjustment would be guesswork.',
    trustSummary: 'Trust is moderate at 58. The OC change itself is confirmed at the highest reliability tier (NFL transaction wire). The scheme analysis from The Athletic is directionally sound. But impact quantification remains speculative.',
    contradictionSummary: 'Contradiction at 42 is moderate. No source directly contradicts the OC change or the expected scheme shift. The uncertainty is about magnitude — how much will the scheme actually change and how quickly.',
    timeline: [
      { ts: hoursAgo(18), label: 'OC fired', detail: 'NFL transaction wire confirms offensive coordinator relieved of duties', kind: 'signal' },
      { ts: hoursAgo(12), label: 'Scheme analysis published', detail: 'The Athletic projects shift from spread to power run under new OC', kind: 'signal' },
      { ts: hoursAgo(8), label: 'Props unchanged', detail: 'Vegas Insider notes skill position props have not adjusted', kind: 'market_move' },
      { ts: hoursAgo(6), label: 'Cluster formed', detail: 'METEOR links coaching change to team total and rush props', kind: 'cluster' },
      { ts: hoursAgo(6), label: 'No action recommended', detail: 'AURORA sets low priority pending first game under new coordinator', kind: 'action' },
    ],
  },
  'cluster-10': {
    recommendationReason: 'Escalate — the BLS employment report materially contradicts the dominant June rate cut narrative. Prediction market pricing is anchored to stale expectations while institutional money has begun repricing. Desk-level escalation required.',
    trustSummary: 'Trust is high at 76, anchored by BLS employment data (the definitive source for labor market conditions) and confirmed by Betfair institutional flow showing smart money repricing the rate path. Fed governor hawkish commentary adds a third confirmation layer.',
    contradictionSummary: 'Contradiction at 35 is moderate. The primary counter-signal is Polymarket stability itself — if the market is not moving, it may have information or reasoning that justifies the current price. However, institutional flow contradicts this interpretation.',
    timeline: [
      { ts: hoursAgo(3), label: 'Jobs report released', detail: 'BLS: +312K non-farm payrolls, significantly above consensus', kind: 'signal' },
      { ts: hoursAgo(2), label: 'Polymarket unmoved', detail: 'June rate cut market stable at 62% despite data', kind: 'market_move' },
      { ts: hoursAgo(1.5), label: 'Cluster formed', detail: 'METEOR identifies narrative lag across 3 prediction markets', kind: 'cluster' },
      { ts: hoursAgo(1), label: 'Institutional repricing', detail: 'Betfair exchange shows institutional money repricing rate path', kind: 'signal' },
      { ts: minutesAgo(45), label: 'Fed commentary', detail: 'Two Fed governors make hawkish remarks following data', kind: 'signal' },
      { ts: minutesAgo(15), label: 'Escalation recommended', detail: 'AURORA recommends desk-level escalation based on composite signals', kind: 'action' },
    ],
  },
  'cluster-11': {
    recommendationReason: 'Hold — three major polls released within 24 hours show directionally opposing shifts. No single narrative holds sufficient conviction. Adjusting positions based on any one poll would create unwarranted directional risk.',
    trustSummary: 'Trust is low at 42 despite each individual pollster having credible methodology. The mutual contradiction among YouGov, Survation, and Redfield collapses aggregate trust because no consistent signal emerges from the data.',
    contradictionSummary: 'Contradiction is near maximum at 78. YouGov shows Party A surging, Survation shows a narrow race, and Redfield shows Party B gaining. This is the rare scenario where more data actually reduces rather than increases conviction.',
    timeline: [
      { ts: hoursAgo(14), label: 'Cluster initialized', detail: 'First poll release triggers cluster creation', kind: 'cluster' },
      { ts: hoursAgo(10), label: 'YouGov: Party A +6', detail: 'First poll shows strong Party A lead, 3-point swing', kind: 'signal' },
      { ts: hoursAgo(8), label: 'Survation: Party A +2', detail: 'Second poll contradicts magnitude of YouGov lead', kind: 'signal' },
      { ts: hoursAgo(6), label: 'Redfield: Party B gains', detail: 'Third poll shows Party B surging — maximum divergence', kind: 'signal' },
      { ts: hoursAgo(4), label: 'Volume spike', detail: 'Polymarket volume up 340% as traders react to contradictions', kind: 'market_move' },
      { ts: hoursAgo(2), label: 'Hold recommendation', detail: 'AURORA recommends holding until polling convergence', kind: 'action' },
    ],
  },
  'cluster-12': {
    recommendationReason: 'Widen spreads — the divergence between signing probability (72%) and implementation probability (55%) reflects genuine legal ambiguity around settlement criteria. Wider spreads protect against adverse resolution outcome.',
    trustSummary: 'Trust is moderate at 60. The legal analysis from The Athletic is well-sourced and raises legitimate concerns. Polymarket data provides observable price divergence. The White House correspondent rumor adds a social signal but cannot be weighted heavily.',
    contradictionSummary: 'Contradiction at 48 reflects the tension between an imminent signing (per WH reporter) and potential implementation delay (per legal analysis). Both can be true simultaneously — the EO can be signed quickly but implementation blocked by courts.',
    timeline: [
      { ts: hoursAgo(9), label: 'Legal analysis published', detail: 'Constitutional law experts flag potential injunction risk', kind: 'signal' },
      { ts: hoursAgo(6), label: 'Cluster formed', detail: 'METEOR connects signing and implementation market divergence', kind: 'cluster' },
      { ts: hoursAgo(3), label: 'Market divergence widens', detail: 'Signing 72% vs implementation 55% — 17-point gap', kind: 'market_move' },
      { ts: hoursAgo(1), label: 'WH rumor: signing imminent', detail: 'White House correspondent reports ceremony being planned', kind: 'signal' },
      { ts: hoursAgo(1), label: 'Widen recommended', detail: 'AURORA recommends wider spreads to address resolution ambiguity', kind: 'action' },
    ],
  },
  'cluster-13': {
    recommendationReason: 'Hold — social media sentiment is not a reliable predictor of primary outcomes. The volume spike on prediction markets lacks institutional polling support. Price movement appears driven by retail social coordination rather than fundamentals.',
    trustSummary: 'Trust is at its lowest at 35. The entire cluster relies on social-tier sources with no institutional polling, no elite endorsements, and manipulation concerns raised by community analysis. This is the weakest possible signal foundation.',
    contradictionSummary: 'Contradiction at 65 is driven by the complete absence of supporting institutional data. The social signal says one thing, but every other data source (polls, endorsements, party infrastructure) says another. The contradiction is structural.',
    timeline: [
      { ts: hoursAgo(20), label: 'Cluster created', detail: 'Monitoring initiated on underdog candidate market', kind: 'cluster' },
      { ts: hoursAgo(12), label: 'Viral moment', detail: 'Candidate clip generates 2M+ views and trending hashtag', kind: 'signal' },
      { ts: hoursAgo(8), label: 'Manipulation allegations', detail: 'Reddit thread alleges coordinated prediction market buying', kind: 'signal' },
      { ts: hoursAgo(5), label: 'PredictIt price doubles', detail: 'Shares double without polling support. Volume spike is anomalous.', kind: 'market_move' },
      { ts: hoursAgo(5), label: 'Hold maintained', detail: 'AURORA maintains hold — no institutional confirmation', kind: 'action' },
    ],
  },
  'cluster-14': {
    recommendationReason: 'Limit exposure — the oil shock creates cascading exposure across three correlated market clusters that share a common risk factor. Individual market limits may be appropriate, but aggregate cross-market exposure exceeds tolerance.',
    trustSummary: 'Trust is high at 75, built on confirmed crude oil price action from Betfair exchange data, internal model cascade analysis, and news corroboration of derivative market lag. The primary signal (supply disruption) is verified.',
    contradictionSummary: 'Contradiction is low at 28. The oil spike is factual. The only open question is whether derivative markets (gasoline, inflation) should adjust — the inflation market stability could reflect rational assessment that the shock is temporary, which would limit cascade severity.',
    timeline: [
      { ts: hoursAgo(2), label: 'Supply disruption reported', detail: 'Major pipeline disruption in Middle East triggers crude spike', kind: 'signal' },
      { ts: hoursAgo(2), label: 'Brent crude +8%', detail: 'Crude oil jumps to $94.50 on Betfair exchange feed', kind: 'market_move' },
      { ts: hoursAgo(1.5), label: 'Cascade model run', detail: 'Internal model maps exposure across oil, gas, and inflation markets', kind: 'signal' },
      { ts: hoursAgo(1), label: 'Gasoline lag identified', detail: 'Gasoline event markets have not adjusted to crude spike', kind: 'alert' },
      { ts: minutesAgo(30), label: 'Inflation market stable', detail: 'Polymarket inflation markets unchanged — rational or stale?', kind: 'signal' },
      { ts: minutesAgo(10), label: 'Limit recommended', detail: 'AURORA recommends cross-market limit reduction', kind: 'action' },
    ],
  },
  'cluster-15': {
    recommendationReason: 'Monitor — the BTC/ETF approval market correlation breakdown is statistically significant but the interpretation is ambiguous. The approval market may have correctly decoupled from spot price, or it may be stale. Wait for further data.',
    trustSummary: 'Trust is moderate at 55. The correlation breakdown is objectively measured (from 0.72 to 0.31) and the BTC price drop is factual. However, whether the approval market should follow BTC price is an interpretive question, not a data question.',
    contradictionSummary: 'Contradiction at 52 reflects the inherent ambiguity. Polymarket elevation at 82% contradicts the BTC price signal. But the approval market may be correct that the regulatory process is on track independent of spot price volatility.',
    timeline: [
      { ts: hoursAgo(16), label: 'Cluster created', detail: 'Correlation monitoring initiated between BTC and ETF market', kind: 'cluster' },
      { ts: hoursAgo(6), label: 'ETF market stable at 82%', detail: 'Approval market holds elevated level despite BTC weakness', kind: 'market_move' },
      { ts: hoursAgo(4), label: 'BTC drops 6%', detail: 'Bitcoin falls from $82k to $77k without clear catalyst', kind: 'signal' },
      { ts: hoursAgo(3), label: 'Correlation breakdown quantified', detail: 'Internal tracker shows r-value drop from 0.72 to 0.31 over past week', kind: 'signal' },
      { ts: hoursAgo(3), label: 'Monitor status set', detail: 'AURORA recommends monitoring for correlation reversion signal', kind: 'action' },
    ],
  },
  'cluster-16': {
    recommendationReason: 'No action — while implied volatility sits below historical average, this is a latent risk that only materializes during earnings releases. No immediate catalyst warrants adjustment. Revisit when earnings season begins.',
    trustSummary: 'Trust is reasonable at 70, based on objective implied-vs-historical volatility comparison from the internal model and supplementary analysis from The Athletic on regulatory headwinds. The quantitative observation is sound even if the timing call is uncertain.',
    contradictionSummary: 'Contradiction is low at 32. No source argues that implied vol is correctly priced or that headwinds are overstated. The open question is whether the low vol environment persists (markets are right) or corrects (thesis is right).',
    timeline: [
      { ts: hoursAgo(22), label: 'Cluster created', detail: 'Earnings season vol monitoring initiated', kind: 'cluster' },
      { ts: hoursAgo(12), label: 'Vol comparison flagged', detail: 'Implied vol 18% vs 24% historical avg — 6-point gap', kind: 'signal' },
      { ts: hoursAgo(10), label: 'Regulatory analysis', detail: 'The Athletic highlights pending antitrust and AI regulation', kind: 'signal' },
      { ts: hoursAgo(8), label: 'Market check', detail: 'Earnings beat rate market at 62% with low volume. Complacent.', kind: 'market_move' },
      { ts: hoursAgo(8), label: 'No action set', detail: 'AURORA sets low priority — monitor through earnings season', kind: 'action' },
    ],
  },
}

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

export {
  mockSources,
  mockClusters,
  mockMarkets,
  mockSignals,
  mockEvidence,
  mockExposure,
  mockReviewItems,
  mockAlerts,
  mockAuditRecords,
}
