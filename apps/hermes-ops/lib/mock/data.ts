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
// Helpers
// ---------------------------------------------------------------------------

/** Return an ISO-8601 timestamp `hoursAgo` hours before "now". */
function ago(hoursAgo: number): string {
  const d = new Date()
  d.setHours(d.getHours() - hoursAgo)
  return d.toISOString()
}

// ---------------------------------------------------------------------------
// Sources
// ---------------------------------------------------------------------------

export const mockSources: Source[] = [
  {
    id: 'source-espn-injury',
    name: 'ESPN Injury Feed',
    type: 'official',
    leagueOrDomain: 'NBA',
    url: 'https://espn.com/injuries',
    reliabilityTier: 'elite',
    sourceTrustScore: 96,
    latencyClass: 'instant',
  },
  {
    id: 'source-nba-wire',
    name: 'NBA Official Wire',
    type: 'official',
    leagueOrDomain: 'NBA',
    url: 'https://nba.com/transactions',
    reliabilityTier: 'elite',
    sourceTrustScore: 98,
    latencyClass: 'fast',
  },
  {
    id: 'source-nfl-wire',
    name: 'NFL Transaction Wire',
    type: 'official',
    leagueOrDomain: 'NFL',
    url: 'https://nfl.com/transactions',
    reliabilityTier: 'elite',
    sourceTrustScore: 97,
    latencyClass: 'fast',
  },
  {
    id: 'source-pinnacle',
    name: 'Pinnacle Line Monitor',
    type: 'market',
    leagueOrDomain: 'Multi',
    url: 'https://pinnacle.com',
    reliabilityTier: 'high',
    sourceTrustScore: 91,
    latencyClass: 'instant',
  },
  {
    id: 'source-consensus',
    name: 'Consensus Market Tracker',
    type: 'market',
    leagueOrDomain: 'Multi',
    reliabilityTier: 'high',
    sourceTrustScore: 85,
    latencyClass: 'fast',
  },
  {
    id: 'source-betfair',
    name: 'Betfair Exchange Feed',
    type: 'market',
    leagueOrDomain: 'Multi',
    url: 'https://betfair.com',
    reliabilityTier: 'high',
    sourceTrustScore: 89,
    latencyClass: 'instant',
  },
  {
    id: 'source-action',
    name: 'Action Network',
    type: 'news',
    leagueOrDomain: 'Multi',
    url: 'https://actionnetwork.com',
    reliabilityTier: 'medium',
    sourceTrustScore: 74,
    latencyClass: 'fast',
  },
  {
    id: 'source-athletic',
    name: 'The Athletic',
    type: 'news',
    leagueOrDomain: 'Multi',
    url: 'https://theathletic.com',
    reliabilityTier: 'high',
    sourceTrustScore: 88,
    latencyClass: 'delayed',
  },
  {
    id: 'source-twitter',
    name: 'Twitter/X Beat Reporters',
    type: 'social',
    leagueOrDomain: 'Multi',
    url: 'https://x.com',
    reliabilityTier: 'medium',
    sourceTrustScore: 62,
    latencyClass: 'instant',
  },
  {
    id: 'source-reddit',
    name: 'Reddit r/sportsbook',
    type: 'social',
    leagueOrDomain: 'Multi',
    url: 'https://reddit.com/r/sportsbook',
    reliabilityTier: 'low',
    sourceTrustScore: 38,
    latencyClass: 'delayed',
  },
  {
    id: 'source-polymarket',
    name: 'Polymarket Feed',
    type: 'market',
    leagueOrDomain: 'Politics',
    url: 'https://polymarket.com',
    reliabilityTier: 'high',
    sourceTrustScore: 86,
    latencyClass: 'instant',
  },
  {
    id: 'source-predictit',
    name: 'PredictIt Data',
    type: 'market',
    leagueOrDomain: 'Politics',
    url: 'https://predictit.org',
    reliabilityTier: 'medium',
    sourceTrustScore: 72,
    latencyClass: 'delayed',
  },
  {
    id: 'source-internal',
    name: 'Internal Model v4.2',
    type: 'internal',
    leagueOrDomain: 'Multi',
    reliabilityTier: 'elite',
    sourceTrustScore: 94,
    latencyClass: 'instant',
  },
  {
    id: 'source-sharp',
    name: 'Sharp Money Tracker',
    type: 'analytics',
    leagueOrDomain: 'Multi',
    reliabilityTier: 'high',
    sourceTrustScore: 83,
    latencyClass: 'fast',
  },
  {
    id: 'source-vegas',
    name: 'Vegas Insider',
    type: 'analytics',
    leagueOrDomain: 'Multi',
    url: 'https://vegasinsider.com',
    reliabilityTier: 'medium',
    sourceTrustScore: 68,
    latencyClass: 'delayed',
  },
]

// ---------------------------------------------------------------------------
// Thesis Clusters
// ---------------------------------------------------------------------------

export const mockClusters: ThesisCluster[] = [
  // ── NBA ──────────────────────────────────────────────────────────────────
  {
    id: 'cluster-1',
    title: 'Injury Confirmation Without Full Market Reprice — Jaylen Brown Knee',
    summary:
      'ESPN confirmed Jaylen Brown will miss Game 4 with a right knee contusion. Pinnacle and Betfair totals have adjusted, but player-prop and alt-line markets remain stale. Exposure is concentrated in correlated props.',
    category: 'NBA',
    eventId: 'event-nba-bos-mia-g4',
    entityIds: ['entity-jaylen-brown', 'entity-bos', 'entity-mia'],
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
    createdAt: ago(6),
    updatedAt: ago(0.5),
  },
  {
    id: 'cluster-2',
    title: 'Correlated Prop Risk Expansion — Playoff Guard Minutes',
    summary:
      'Guard minutes in the DAL/OKC series are trending 8% above regular-season averages. Player prop lines for assists, rebounds, and points have not absorbed the minutes uplift, creating a correlated tail across 14 open markets.',
    category: 'NBA',
    eventId: 'event-nba-dal-okc-series',
    entityIds: ['entity-luka', 'entity-shai', 'entity-dal', 'entity-okc'],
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
    createdAt: ago(10),
    updatedAt: ago(1.2),
  },
  {
    id: 'cluster-3',
    title: 'Late Official Confirmation vs Social Consensus — Lineup Change',
    summary:
      'Multiple beat reporters on X/Twitter have indicated Paolo Banchero will return to the starting lineup tonight, but the NBA official wire has not confirmed. Market is pricing in his return; if the wire delays or contradicts, lines revert.',
    category: 'NBA',
    eventId: 'event-nba-orl-cle',
    entityIds: ['entity-banchero', 'entity-orl', 'entity-cle'],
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
    createdAt: ago(4),
    updatedAt: ago(0.8),
  },
  {
    id: 'cluster-4',
    title: 'Stale Total After Pace Shift — BOS/MIL Game 3',
    summary:
      'Milwaukee switched to a slower half-court offense in Games 1-2. Game total still reflects pre-series pace projections. Internal model projects 6.5 points lower than the current posted line.',
    category: 'NBA',
    eventId: 'event-nba-bos-mil-g3',
    entityIds: ['entity-bos', 'entity-mil'],
    marketIds: ['market-4-1', 'market-4-2', 'market-4-3'],
    signalIds: ['signal-4-1', 'signal-4-2', 'signal-4-3', 'signal-4-4'],
    vulnerabilityScore: 77,
    urgencyScore: 72,
    confidenceScore: 74,
    contradictionScore: 30,
    trustScore: 79,
    fragilityScore: 52,
    exposureSensitivityScore: 68,
    status: 'review_now',
    recommendation: 'reprice',
    createdAt: ago(8),
    updatedAt: ago(1),
  },
  {
    id: 'cluster-5',
    title: 'Model Divergence on Series Price — DAL/OKC',
    summary:
      'Internal model v4.2 prices DAL series win probability at 58%, while consensus market sits at 44%. High contradiction between model and market; unclear which side is stale.',
    category: 'NBA',
    eventId: 'event-nba-dal-okc-series',
    entityIds: ['entity-dal', 'entity-okc'],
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
    createdAt: ago(14),
    updatedAt: ago(3),
  },

  // ── NFL ──────────────────────────────────────────────────────────────────
  {
    id: 'cluster-6',
    title: 'Quarterback Availability Ambiguity — Week 14 SNF',
    summary:
      'Starting QB listed as questionable for SNF. Wednesday practice was limited, Thursday was DNP, Friday upgrade to limited. Conflicting reports from beat reporters and team sources. Spread and totals exposure is very high.',
    category: 'NFL',
    eventId: 'event-nfl-snf-week14',
    entityIds: ['entity-mahomes', 'entity-kc', 'entity-buf'],
    marketIds: ['market-6-1', 'market-6-2', 'market-6-3', 'market-6-4'],
    signalIds: ['signal-6-1', 'signal-6-2', 'signal-6-3', 'signal-6-4', 'signal-6-5'],
    vulnerabilityScore: 86,
    urgencyScore: 88,
    confidenceScore: 58,
    contradictionScore: 45,
    trustScore: 62,
    fragilityScore: 71,
    exposureSensitivityScore: 91,
    status: 'review_now',
    recommendation: 'review_now',
    createdAt: ago(18),
    updatedAt: ago(0.3),
  },
  {
    id: 'cluster-7',
    title: 'Weather Model Impact Not Priced — DEN/BUF Totals',
    summary:
      'NOAA severe-weather model projects 25mph sustained winds with gusts to 40mph at kickoff. Current totals have not moved from indoor-equivalent levels. Historical under-rate in similar conditions is 78%.',
    category: 'NFL',
    eventId: 'event-nfl-den-buf',
    entityIds: ['entity-den', 'entity-buf'],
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
    createdAt: ago(12),
    updatedAt: ago(2),
  },
  {
    id: 'cluster-8',
    title: 'Sharp Money vs Public Consensus Divergence — TNF',
    summary:
      'Sharp trackers show 72% of money on ATL +3.5, while 68% of tickets are on NO -3.5. Classic sharp-vs-public split with no line movement toward the sharp side yet.',
    category: 'NFL',
    eventId: 'event-nfl-tnf-atl-no',
    entityIds: ['entity-atl', 'entity-no'],
    marketIds: ['market-8-1', 'market-8-2'],
    signalIds: ['signal-8-1', 'signal-8-2', 'signal-8-3', 'signal-8-4'],
    vulnerabilityScore: 62,
    urgencyScore: 48,
    confidenceScore: 66,
    contradictionScore: 55,
    trustScore: 65,
    fragilityScore: 48,
    exposureSensitivityScore: 45,
    status: 'low_priority',
    recommendation: 'monitor',
    createdAt: ago(20),
    updatedAt: ago(4),
  },
  {
    id: 'cluster-9',
    title: 'Coaching Change Ripple — Offensive Line Props',
    summary:
      'New OC hire in CHI is expected to shift from zone to gap-blocking scheme. Rushing props and OL-adjacent markets have not adjusted. Impact is moderate but diffuse across skill positions.',
    category: 'NFL',
    eventId: 'event-nfl-chi-week15',
    entityIds: ['entity-chi'],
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
    createdAt: ago(22),
    updatedAt: ago(6),
  },

  // ── Politics ─────────────────────────────────────────────────────────────
  {
    id: 'cluster-10',
    title: 'Narrative Lag vs Signal Shift — Fed Rate Cut June',
    summary:
      'New CPI and jobs data released in the last 12 hours both point away from a June cut. Polymarket still prices June cut at 62%, but Betfair has dropped to 48%. Narrative lag is widening as news outlets repeat the old consensus.',
    category: 'Politics',
    eventId: 'event-pol-fed-june',
    entityIds: ['entity-fed', 'entity-usd'],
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
    createdAt: ago(11),
    updatedAt: ago(0.4),
  },
  {
    id: 'cluster-11',
    title: 'Conviction Collapse — UK Election Polling Divergence',
    summary:
      'Three major UK polls released in the last 48 hours show a 12-point spread in projected Labour lead. YouGov, Ipsos, and Savanta are fundamentally disagreeing on methodology. Markets are frozen around stale consensus.',
    category: 'Politics',
    eventId: 'event-pol-uk-election',
    entityIds: ['entity-labour', 'entity-tory'],
    marketIds: ['market-11-1', 'market-11-2'],
    signalIds: ['signal-11-1', 'signal-11-2', 'signal-11-3'],
    vulnerabilityScore: 74,
    urgencyScore: 62,
    confidenceScore: 45,
    contradictionScore: 78,
    trustScore: 42,
    fragilityScore: 82,
    exposureSensitivityScore: 65,
    status: 'hold',
    recommendation: 'monitor',
    createdAt: ago(16),
    updatedAt: ago(5),
  },
  {
    id: 'cluster-12',
    title: 'Resolution Ambiguity Risk — Executive Order Timing',
    summary:
      'A Polymarket contract on "Executive Order signed by March 31" has ambiguous resolution criteria. Legal interpretations differ on whether a signing ceremony vs. Federal Register publication counts. Spread is wide.',
    category: 'Politics',
    eventId: 'event-pol-eo-timing',
    entityIds: ['entity-potus'],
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
    createdAt: ago(9),
    updatedAt: ago(2.5),
  },
  {
    id: 'cluster-13',
    title: 'Social Sentiment Overweight — Primary Nomination Market',
    summary:
      'X/Twitter sentiment on a dark-horse primary candidate has surged 400% in 48 hours. Prediction markets have ticked up 3 cents, but fundamentals (endorsements, polling, fundraising) show no change. Risk of sentiment-driven mispricing.',
    category: 'Politics',
    eventId: 'event-pol-primary',
    entityIds: ['entity-candidate-x'],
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
    recommendation: 'monitor',
    createdAt: ago(20),
    updatedAt: ago(8),
  },

  // ── Macro ────────────────────────────────────────────────────────────────
  {
    id: 'cluster-14',
    title: 'Cross-Market Contagion — Oil Shock Derivative Exposure',
    summary:
      'Brent crude spiked 8% on OPEC+ surprise cut. Derivative event markets (airline earnings, inflation bets, gas-price contracts) have partial repricing. Correlated exposure across 6 market types totals $2.4M notional.',
    category: 'Macro',
    eventId: 'event-macro-oil-shock',
    entityIds: ['entity-opec', 'entity-brent'],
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
    createdAt: ago(7),
    updatedAt: ago(0.6),
  },
  {
    id: 'cluster-15',
    title: 'Stale Crypto Correlation — BTC/ETF Event Market',
    summary:
      'BTC dropped 6% in the last 18 hours on exchange outflow data. Correlated event markets (ETF approval date, SEC action timing) have not repriced. Low liquidity in event markets amplifies the lag.',
    category: 'Macro',
    eventId: 'event-macro-btc-etf',
    entityIds: ['entity-btc', 'entity-sec'],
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
    createdAt: ago(15),
    updatedAt: ago(3),
  },
  {
    id: 'cluster-16',
    title: 'Earnings Season Volatility Underpriced — Tech Sector',
    summary:
      'Historical analysis shows Q1 tech earnings vol has been underpriced in 7 of the last 10 years. Current implied vol across tech-sector event markets is 15% below the 5-year average. Low urgency but persistent edge.',
    category: 'Macro',
    eventId: 'event-macro-tech-earnings',
    entityIds: ['entity-tech-sector'],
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
    createdAt: ago(23),
    updatedAt: ago(10),
  },
]

// ---------------------------------------------------------------------------
// Markets
// ---------------------------------------------------------------------------

export const mockMarkets: Market[] = [
  // Cluster 1 — Jaylen Brown injury
  { id: 'market-1-1', sportsbook: 'Pinnacle', eventId: 'event-nba-bos-mia-g4', marketType: 'spread', line: -5.5, price: -110, status: 'open', limitState: 'normal', updatedAt: ago(0.5) },
  { id: 'market-1-2', sportsbook: 'DraftKings', eventId: 'event-nba-bos-mia-g4', marketType: 'player_prop', line: 'Derrick White O 22.5 pts', price: -105, status: 'watch', limitState: 'reduced', updatedAt: ago(2) },
  { id: 'market-1-3', sportsbook: 'FanDuel', eventId: 'event-nba-bos-mia-g4', marketType: 'total', line: 209.5, price: -110, status: 'open', limitState: 'normal', updatedAt: ago(1) },

  // Cluster 2 — Guard minutes
  { id: 'market-2-1', sportsbook: 'Pinnacle', eventId: 'event-nba-dal-okc-series', marketType: 'player_prop', line: 'Luka Doncic O 32.5 pts', price: -115, status: 'open', limitState: 'normal', updatedAt: ago(1.5) },
  { id: 'market-2-2', sportsbook: 'BetMGM', eventId: 'event-nba-dal-okc-series', marketType: 'player_prop', line: 'SGA O 28.5 pts', price: -108, status: 'watch', limitState: 'reduced', updatedAt: ago(2) },
  { id: 'market-2-3', sportsbook: 'DraftKings', eventId: 'event-nba-dal-okc-series', marketType: 'player_prop', line: 'Luka O 9.5 ast', price: +105, status: 'open', limitState: 'normal', updatedAt: ago(3) },

  // Cluster 3 — Lineup change
  { id: 'market-3-1', sportsbook: 'FanDuel', eventId: 'event-nba-orl-cle', marketType: 'spread', line: 3.5, price: -110, status: 'open', limitState: 'normal', updatedAt: ago(1) },
  { id: 'market-3-2', sportsbook: 'Pinnacle', eventId: 'event-nba-orl-cle', marketType: 'moneyline', line: 'ORL', price: +145, status: 'open', limitState: 'normal', updatedAt: ago(1.2) },

  // Cluster 4 — Pace shift
  { id: 'market-4-1', sportsbook: 'Pinnacle', eventId: 'event-nba-bos-mil-g3', marketType: 'total', line: 222.5, price: -110, status: 'open', limitState: 'normal', updatedAt: ago(1) },
  { id: 'market-4-2', sportsbook: 'Caesars', eventId: 'event-nba-bos-mil-g3', marketType: 'total', line: 223, price: -110, status: 'open', limitState: 'normal', updatedAt: ago(2) },
  { id: 'market-4-3', sportsbook: 'BetMGM', eventId: 'event-nba-bos-mil-g3', marketType: 'alt_total', line: 'U 216.5', price: +120, status: 'watch', limitState: 'reduced', updatedAt: ago(3) },

  // Cluster 5 — Series price
  { id: 'market-5-1', sportsbook: 'Pinnacle', eventId: 'event-nba-dal-okc-series', marketType: 'series', line: 'DAL wins series', price: +135, status: 'open', limitState: 'normal', updatedAt: ago(4) },
  { id: 'market-5-2', sportsbook: 'Betfair', eventId: 'event-nba-dal-okc-series', marketType: 'series', line: 'DAL wins series', price: +128, status: 'open', limitState: 'normal', updatedAt: ago(5) },

  // Cluster 6 — QB availability
  { id: 'market-6-1', sportsbook: 'Pinnacle', eventId: 'event-nfl-snf-week14', marketType: 'spread', line: -3, price: -110, status: 'watch', limitState: 'reduced', updatedAt: ago(0.5) },
  { id: 'market-6-2', sportsbook: 'DraftKings', eventId: 'event-nfl-snf-week14', marketType: 'total', line: 48.5, price: -110, status: 'watch', limitState: 'reduced', updatedAt: ago(0.5) },
  { id: 'market-6-3', sportsbook: 'FanDuel', eventId: 'event-nfl-snf-week14', marketType: 'moneyline', line: 'KC', price: -155, status: 'open', limitState: 'normal', updatedAt: ago(1) },
  { id: 'market-6-4', sportsbook: 'BetMGM', eventId: 'event-nfl-snf-week14', marketType: 'player_prop', line: 'Mahomes O 275.5 yds', price: -112, status: 'suspended', limitState: 'high-risk', updatedAt: ago(0.3) },

  // Cluster 7 — Weather
  { id: 'market-7-1', sportsbook: 'Pinnacle', eventId: 'event-nfl-den-buf', marketType: 'total', line: 45.5, price: -110, status: 'open', limitState: 'normal', updatedAt: ago(2) },
  { id: 'market-7-2', sportsbook: 'Caesars', eventId: 'event-nfl-den-buf', marketType: 'total', line: 46, price: -110, status: 'open', limitState: 'normal', updatedAt: ago(3) },

  // Cluster 8 — Sharp vs public
  { id: 'market-8-1', sportsbook: 'Pinnacle', eventId: 'event-nfl-tnf-atl-no', marketType: 'spread', line: 3.5, price: -110, status: 'open', limitState: 'normal', updatedAt: ago(4) },
  { id: 'market-8-2', sportsbook: 'DraftKings', eventId: 'event-nfl-tnf-atl-no', marketType: 'moneyline', line: 'ATL', price: +148, status: 'open', limitState: 'normal', updatedAt: ago(5) },

  // Cluster 9 — Coaching change
  { id: 'market-9-1', sportsbook: 'FanDuel', eventId: 'event-nfl-chi-week15', marketType: 'player_prop', line: 'CHI RB O 72.5 rush yds', price: -110, status: 'open', limitState: 'normal', updatedAt: ago(6) },
  { id: 'market-9-2', sportsbook: 'BetMGM', eventId: 'event-nfl-chi-week15', marketType: 'team_total', line: 'CHI O 19.5', price: -105, status: 'open', limitState: 'normal', updatedAt: ago(7) },

  // Cluster 10 — Fed rate cut
  { id: 'market-10-1', sportsbook: 'Polymarket', eventId: 'event-pol-fed-june', marketType: 'binary', line: 'June rate cut YES', price: 0.62, status: 'open', limitState: 'normal', updatedAt: ago(0.5) },
  { id: 'market-10-2', sportsbook: 'Betfair', eventId: 'event-pol-fed-june', marketType: 'binary', line: 'June rate cut YES', price: 0.48, status: 'open', limitState: 'normal', updatedAt: ago(0.4) },
  { id: 'market-10-3', sportsbook: 'PredictIt', eventId: 'event-pol-fed-june', marketType: 'binary', line: 'June rate cut YES', price: 0.58, status: 'open', limitState: 'normal', updatedAt: ago(2) },

  // Cluster 11 — UK election
  { id: 'market-11-1', sportsbook: 'Betfair', eventId: 'event-pol-uk-election', marketType: 'binary', line: 'Labour majority', price: 0.72, status: 'open', limitState: 'normal', updatedAt: ago(5) },
  { id: 'market-11-2', sportsbook: 'Polymarket', eventId: 'event-pol-uk-election', marketType: 'binary', line: 'Labour majority', price: 0.74, status: 'open', limitState: 'normal', updatedAt: ago(6) },

  // Cluster 12 — EO timing
  { id: 'market-12-1', sportsbook: 'Polymarket', eventId: 'event-pol-eo-timing', marketType: 'binary', line: 'EO signed by Mar 31 YES', price: 0.55, status: 'open', limitState: 'normal', updatedAt: ago(2) },
  { id: 'market-12-2', sportsbook: 'PredictIt', eventId: 'event-pol-eo-timing', marketType: 'binary', line: 'EO signed by Mar 31 YES', price: 0.48, status: 'open', limitState: 'normal', updatedAt: ago(3) },
  { id: 'market-12-3', sportsbook: 'Betfair', eventId: 'event-pol-eo-timing', marketType: 'binary', line: 'EO signed by Mar 31 YES', price: 0.52, status: 'open', limitState: 'normal', updatedAt: ago(4) },

  // Cluster 13 — Primary sentiment
  { id: 'market-13-1', sportsbook: 'Polymarket', eventId: 'event-pol-primary', marketType: 'binary', line: 'Candidate X nomination YES', price: 0.08, status: 'open', limitState: 'normal', updatedAt: ago(8) },
  { id: 'market-13-2', sportsbook: 'PredictIt', eventId: 'event-pol-primary', marketType: 'binary', line: 'Candidate X nomination YES', price: 0.06, status: 'open', limitState: 'normal', updatedAt: ago(10) },

  // Cluster 14 — Oil shock
  { id: 'market-14-1', sportsbook: 'Polymarket', eventId: 'event-macro-oil-shock', marketType: 'binary', line: 'Brent > $95 by April YES', price: 0.42, status: 'open', limitState: 'normal', updatedAt: ago(1) },
  { id: 'market-14-2', sportsbook: 'Betfair', eventId: 'event-macro-oil-shock', marketType: 'binary', line: 'Airline earnings miss Q2 YES', price: 0.58, status: 'watch', limitState: 'reduced', updatedAt: ago(1.5) },
  { id: 'market-14-3', sportsbook: 'PredictIt', eventId: 'event-macro-oil-shock', marketType: 'binary', line: 'US gas price > $4.50 June YES', price: 0.35, status: 'open', limitState: 'normal', updatedAt: ago(3) },

  // Cluster 15 — Crypto correlation
  { id: 'market-15-1', sportsbook: 'Polymarket', eventId: 'event-macro-btc-etf', marketType: 'binary', line: 'BTC ETF approved by Q2 YES', price: 0.68, status: 'open', limitState: 'normal', updatedAt: ago(3) },
  { id: 'market-15-2', sportsbook: 'Betfair', eventId: 'event-macro-btc-etf', marketType: 'binary', line: 'SEC action by April YES', price: 0.45, status: 'open', limitState: 'normal', updatedAt: ago(5) },

  // Cluster 16 — Tech earnings vol
  { id: 'market-16-1', sportsbook: 'Polymarket', eventId: 'event-macro-tech-earnings', marketType: 'binary', line: 'AAPL earnings beat Q1 YES', price: 0.72, status: 'open', limitState: 'normal', updatedAt: ago(10) },
  { id: 'market-16-2', sportsbook: 'PredictIt', eventId: 'event-macro-tech-earnings', marketType: 'binary', line: 'Tech sector vol spike Q1 YES', price: 0.38, status: 'open', limitState: 'normal', updatedAt: ago(12) },
]

// ---------------------------------------------------------------------------
// Signals
// ---------------------------------------------------------------------------

export const mockSignals: Signal[] = [
  // Cluster 1
  { id: 'signal-1-1', sourceId: 'source-espn-injury', entityIds: ['entity-jaylen-brown'], marketIds: ['market-1-1', 'market-1-2', 'market-1-3'], eventId: 'event-nba-bos-mia-g4', title: 'Jaylen Brown OUT — right knee contusion', summary: 'ESPN injury report confirms Brown will not play in Game 4. MRI showed no structural damage but he is day-to-day.', signalType: 'injury', timestamp: ago(3), noveltyScore: 95, relevanceScore: 92, trustScore: 96 },
  { id: 'signal-1-2', sourceId: 'source-pinnacle', entityIds: ['entity-bos'], marketIds: ['market-1-1'], eventId: 'event-nba-bos-mia-g4', title: 'Pinnacle BOS spread moves -7 to -5.5', summary: 'Spread adjusted 1.5 points after Brown news. Alt lines and props remain stale.', signalType: 'movement', timestamp: ago(2.5), noveltyScore: 80, relevanceScore: 88, trustScore: 91 },
  { id: 'signal-1-3', sourceId: 'source-internal', entityIds: ['entity-bos', 'entity-mia'], marketIds: ['market-1-1', 'market-1-3'], eventId: 'event-nba-bos-mia-g4', title: 'Model reprices BOS -4 without Brown', summary: 'Internal model v4.2 projects BOS -4 with Brown out, implying current -5.5 still overvalues BOS.', signalType: 'model', timestamp: ago(2), noveltyScore: 85, relevanceScore: 90, trustScore: 94 },
  { id: 'signal-1-4', sourceId: 'source-twitter', entityIds: ['entity-jaylen-brown'], marketIds: ['market-1-2'], eventId: 'event-nba-bos-mia-g4', title: 'Beat reporter: Brown seen walking without brace', summary: '@ShamsCharania reports Brown leaving facility without a brace. Could return Game 5.', signalType: 'rumor', timestamp: ago(1), noveltyScore: 70, relevanceScore: 65, trustScore: 62 },

  // Cluster 2
  { id: 'signal-2-1', sourceId: 'source-internal', entityIds: ['entity-luka', 'entity-shai'], marketIds: ['market-2-1', 'market-2-2'], eventId: 'event-nba-dal-okc-series', title: 'Guard minutes trending +8% in DAL/OKC', summary: 'Internal tracking shows playoff guard minutes consistently above regular-season baseline.', signalType: 'model', timestamp: ago(4), noveltyScore: 72, relevanceScore: 78, trustScore: 94 },
  { id: 'signal-2-2', sourceId: 'source-sharp', entityIds: ['entity-luka'], marketIds: ['market-2-1', 'market-2-3'], eventId: 'event-nba-dal-okc-series', title: 'Sharp action on Luka overs across books', summary: 'Sharp money tracker shows coordinated over action on Luka points and assists across 4 books.', signalType: 'movement', timestamp: ago(3), noveltyScore: 68, relevanceScore: 82, trustScore: 83 },
  { id: 'signal-2-3', sourceId: 'source-action', entityIds: ['entity-dal', 'entity-okc'], marketIds: ['market-2-2'], eventId: 'event-nba-dal-okc-series', title: 'Action Network: playoff prop inefficiency report', summary: 'Analysis piece highlighting systematic prop mispricing in playoff series with minutes creep.', signalType: 'news', timestamp: ago(6), noveltyScore: 55, relevanceScore: 72, trustScore: 74 },

  // Cluster 3
  { id: 'signal-3-1', sourceId: 'source-twitter', entityIds: ['entity-banchero'], marketIds: ['market-3-1'], eventId: 'event-nba-orl-cle', title: 'Multiple reporters: Banchero starting tonight', summary: 'Three ORL beat reporters on X confirm Banchero is expected in the starting lineup.', signalType: 'rumor', timestamp: ago(2), noveltyScore: 82, relevanceScore: 85, trustScore: 62 },
  { id: 'signal-3-2', sourceId: 'source-nba-wire', entityIds: ['entity-banchero', 'entity-orl'], marketIds: ['market-3-1', 'market-3-2'], eventId: 'event-nba-orl-cle', title: 'NBA wire: no lineup update yet for ORL', summary: 'Official injury report still lists Banchero as questionable. No upgrade.', signalType: 'status', timestamp: ago(1.5), noveltyScore: 60, relevanceScore: 80, trustScore: 98 },
  { id: 'signal-3-3', sourceId: 'source-pinnacle', entityIds: ['entity-orl'], marketIds: ['market-3-1', 'market-3-2'], eventId: 'event-nba-orl-cle', title: 'Pinnacle moves ORL line as if Banchero plays', summary: 'Line moved from +6 to +3.5 suggesting market is pricing in Banchero return.', signalType: 'movement', timestamp: ago(1.2), noveltyScore: 75, relevanceScore: 88, trustScore: 91 },
  { id: 'signal-3-4', sourceId: 'source-reddit', entityIds: ['entity-banchero'], marketIds: ['market-3-1'], eventId: 'event-nba-orl-cle', title: 'Reddit discussion: Banchero warmup video circulating', summary: 'Users sharing video of Banchero in full warmups. Unverified source.', signalType: 'rumor', timestamp: ago(0.8), noveltyScore: 40, relevanceScore: 55, trustScore: 38 },

  // Cluster 4
  { id: 'signal-4-1', sourceId: 'source-internal', entityIds: ['entity-bos', 'entity-mil'], marketIds: ['market-4-1', 'market-4-2'], eventId: 'event-nba-bos-mil-g3', title: 'Model: MIL pace down 6.2 possessions/game in series', summary: 'Internal pace model shows MIL running 6.2 fewer possessions than regular season, depressing scoring.', signalType: 'model', timestamp: ago(3), noveltyScore: 88, relevanceScore: 90, trustScore: 94 },
  { id: 'signal-4-2', sourceId: 'source-athletic', entityIds: ['entity-mil'], marketIds: ['market-4-1'], eventId: 'event-nba-bos-mil-g3', title: 'The Athletic: Doc Rivers adopting grind-it-out style', summary: 'Detailed analysis of Rivers\' half-court offense and its impact on game pace and scoring.', signalType: 'news', timestamp: ago(5), noveltyScore: 65, relevanceScore: 78, trustScore: 88 },
  { id: 'signal-4-3', sourceId: 'source-consensus', entityIds: ['entity-bos', 'entity-mil'], marketIds: ['market-4-1', 'market-4-2', 'market-4-3'], eventId: 'event-nba-bos-mil-g3', title: 'Consensus total stuck at 222-223 range', summary: 'Market consensus has not moved totals despite two low-scoring games in the series.', signalType: 'movement', timestamp: ago(2), noveltyScore: 72, relevanceScore: 85, trustScore: 85 },
  { id: 'signal-4-4', sourceId: 'source-sharp', entityIds: ['entity-bos', 'entity-mil'], marketIds: ['market-4-3'], eventId: 'event-nba-bos-mil-g3', title: 'Sharp under action building on alt totals', summary: 'Sharp money tracker shows 65% of money flowing to under on alt totals.', signalType: 'movement', timestamp: ago(1.5), noveltyScore: 78, relevanceScore: 82, trustScore: 83 },

  // Cluster 5
  { id: 'signal-5-1', sourceId: 'source-internal', entityIds: ['entity-dal', 'entity-okc'], marketIds: ['market-5-1', 'market-5-2'], eventId: 'event-nba-dal-okc-series', title: 'Model: DAL series win prob 58% vs market 44%', summary: 'Internal model v4.2 shows 14-point divergence from market consensus on series outcome.', signalType: 'model', timestamp: ago(6), noveltyScore: 82, relevanceScore: 85, trustScore: 94 },
  { id: 'signal-5-2', sourceId: 'source-betfair', entityIds: ['entity-dal', 'entity-okc'], marketIds: ['market-5-2'], eventId: 'event-nba-dal-okc-series', title: 'Betfair exchange: DAL drifting from +120 to +128', summary: 'Exchange price shows DAL series price drifting outward over 48 hours.', signalType: 'movement', timestamp: ago(5), noveltyScore: 55, relevanceScore: 72, trustScore: 89 },
  { id: 'signal-5-3', sourceId: 'source-vegas', entityIds: ['entity-dal', 'entity-okc'], marketIds: ['market-5-1'], eventId: 'event-nba-dal-okc-series', title: 'Vegas consensus leans OKC despite home-court shift', summary: 'Vegas Insider reporting majority of books hold OKC as series favorite despite DAL taking HCA.', signalType: 'news', timestamp: ago(8), noveltyScore: 45, relevanceScore: 68, trustScore: 68 },

  // Cluster 6
  { id: 'signal-6-1', sourceId: 'source-nfl-wire', entityIds: ['entity-mahomes'], marketIds: ['market-6-1', 'market-6-2', 'market-6-3', 'market-6-4'], eventId: 'event-nfl-snf-week14', title: 'NFL wire: Mahomes listed questionable', summary: 'Official injury report lists Mahomes as questionable with right ankle. LP/DNP/LP practice pattern.', signalType: 'status', timestamp: ago(6), noveltyScore: 90, relevanceScore: 95, trustScore: 97 },
  { id: 'signal-6-2', sourceId: 'source-twitter', entityIds: ['entity-mahomes', 'entity-kc'], marketIds: ['market-6-1', 'market-6-4'], eventId: 'event-nfl-snf-week14', title: 'Beat reporter: Mahomes looked good in Friday practice', summary: '@RapSheet says Mahomes participated in 11-on-11 drills and "looked like himself."', signalType: 'rumor', timestamp: ago(3), noveltyScore: 78, relevanceScore: 88, trustScore: 62 },
  { id: 'signal-6-3', sourceId: 'source-twitter', entityIds: ['entity-mahomes', 'entity-kc'], marketIds: ['market-6-1'], eventId: 'event-nfl-snf-week14', title: 'Conflicting report: Mahomes ankle "not right"', summary: 'Local KC reporter says sources indicate Mahomes ankle is not 100% and game-time decision likely.', signalType: 'rumor', timestamp: ago(2), noveltyScore: 75, relevanceScore: 85, trustScore: 55 },
  { id: 'signal-6-4', sourceId: 'source-pinnacle', entityIds: ['entity-kc', 'entity-buf'], marketIds: ['market-6-1', 'market-6-2'], eventId: 'event-nfl-snf-week14', title: 'Pinnacle spread volatile: -3 to -2 to -3', summary: 'Spread oscillating as market reacts to conflicting reports. Unusual for Pinnacle.', signalType: 'movement', timestamp: ago(1), noveltyScore: 82, relevanceScore: 90, trustScore: 91 },
  { id: 'signal-6-5', sourceId: 'source-sharp', entityIds: ['entity-kc', 'entity-buf'], marketIds: ['market-6-1', 'market-6-2'], eventId: 'event-nfl-snf-week14', title: 'Sharp money sitting on sidelines for SNF', summary: 'Unusual absence of sharp action suggesting professionals waiting for clarity on QB status.', signalType: 'movement', timestamp: ago(0.5), noveltyScore: 70, relevanceScore: 78, trustScore: 83 },

  // Cluster 7
  { id: 'signal-7-1', sourceId: 'source-internal', entityIds: ['entity-den', 'entity-buf'], marketIds: ['market-7-1', 'market-7-2'], eventId: 'event-nfl-den-buf', title: 'Weather model: 25mph sustained, gusts to 40', summary: 'NOAA integration shows severe wind conditions at Highmark Stadium at kickoff. Historical under rate 78%.', signalType: 'model', timestamp: ago(4), noveltyScore: 88, relevanceScore: 85, trustScore: 94 },
  { id: 'signal-7-2', sourceId: 'source-action', entityIds: ['entity-den', 'entity-buf'], marketIds: ['market-7-1'], eventId: 'event-nfl-den-buf', title: 'Action Network: totals flat despite weather forecast', summary: 'Article noting totals have not moved despite worsening weather outlook.', signalType: 'news', timestamp: ago(3), noveltyScore: 65, relevanceScore: 78, trustScore: 74 },
  { id: 'signal-7-3', sourceId: 'source-vegas', entityIds: ['entity-den', 'entity-buf'], marketIds: ['market-7-1', 'market-7-2'], eventId: 'event-nfl-den-buf', title: 'Vegas totals anchored at 45.5-46 range', summary: 'Vegas Insider consensus shows no movement on DEN/BUF total despite weather data.', signalType: 'movement', timestamp: ago(2), noveltyScore: 55, relevanceScore: 72, trustScore: 68 },

  // Cluster 8
  { id: 'signal-8-1', sourceId: 'source-sharp', entityIds: ['entity-atl'], marketIds: ['market-8-1'], eventId: 'event-nfl-tnf-atl-no', title: 'Sharp money: 72% of dollars on ATL +3.5', summary: 'Sharp money tracker shows lopsided dollar-side action on ATL despite ticket split favoring NO.', signalType: 'movement', timestamp: ago(6), noveltyScore: 72, relevanceScore: 80, trustScore: 83 },
  { id: 'signal-8-2', sourceId: 'source-consensus', entityIds: ['entity-atl', 'entity-no'], marketIds: ['market-8-1'], eventId: 'event-nfl-tnf-atl-no', title: 'Public: 68% of tickets on NO -3.5', summary: 'Consensus market data shows public heavily favoring NO on the spread.', signalType: 'movement', timestamp: ago(5), noveltyScore: 55, relevanceScore: 75, trustScore: 85 },
  { id: 'signal-8-3', sourceId: 'source-pinnacle', entityIds: ['entity-atl', 'entity-no'], marketIds: ['market-8-1', 'market-8-2'], eventId: 'event-nfl-tnf-atl-no', title: 'Pinnacle line unmoved at 3.5', summary: 'Despite sharp/public split, the line has not moved. Could indicate balanced book or resistance.', signalType: 'movement', timestamp: ago(4), noveltyScore: 60, relevanceScore: 72, trustScore: 91 },
  { id: 'signal-8-4', sourceId: 'source-action', entityIds: ['entity-atl', 'entity-no'], marketIds: ['market-8-1'], eventId: 'event-nfl-tnf-atl-no', title: 'Action Network: "this is a classic sharp trap"', summary: 'Editorial analysis suggesting the sharp/public divergence signals a potential sharp side play.', signalType: 'news', timestamp: ago(3), noveltyScore: 48, relevanceScore: 65, trustScore: 74 },

  // Cluster 9
  { id: 'signal-9-1', sourceId: 'source-nfl-wire', entityIds: ['entity-chi'], marketIds: ['market-9-1', 'market-9-2'], eventId: 'event-nfl-chi-week15', title: 'NFL wire: CHI hires new OC from gap-scheme background', summary: 'Official transaction confirms new OC hire. Known for power run game and gap blocking.', signalType: 'news', timestamp: ago(18), noveltyScore: 85, relevanceScore: 72, trustScore: 97 },
  { id: 'signal-9-2', sourceId: 'source-athletic', entityIds: ['entity-chi'], marketIds: ['market-9-1'], eventId: 'event-nfl-chi-week15', title: 'The Athletic: scheme change could boost RB production', summary: 'In-depth analysis of how gap-scheme shift could benefit CHI rushing attack in remaining games.', signalType: 'news', timestamp: ago(12), noveltyScore: 62, relevanceScore: 68, trustScore: 88 },
  { id: 'signal-9-3', sourceId: 'source-internal', entityIds: ['entity-chi'], marketIds: ['market-9-1', 'market-9-2'], eventId: 'event-nfl-chi-week15', title: 'Model: CHI rushing props undervalued by 4-6%', summary: 'Internal model projects moderate uplift to CHI rushing production under new scheme.', signalType: 'model', timestamp: ago(8), noveltyScore: 70, relevanceScore: 75, trustScore: 94 },

  // Cluster 10
  { id: 'signal-10-1', sourceId: 'source-polymarket', entityIds: ['entity-fed'], marketIds: ['market-10-1'], eventId: 'event-pol-fed-june', title: 'Polymarket: June cut still at 62 cents', summary: 'Despite new data, Polymarket contract has barely moved. Slow repricing or narrative stickiness.', signalType: 'movement', timestamp: ago(1), noveltyScore: 78, relevanceScore: 92, trustScore: 86 },
  { id: 'signal-10-2', sourceId: 'source-betfair', entityIds: ['entity-fed'], marketIds: ['market-10-2'], eventId: 'event-pol-fed-june', title: 'Betfair: June cut drops to 48 cents', summary: 'Betfair exchange reacting faster to new CPI data. 14-cent gap with Polymarket.', signalType: 'movement', timestamp: ago(0.8), noveltyScore: 85, relevanceScore: 90, trustScore: 89 },
  { id: 'signal-10-3', sourceId: 'source-internal', entityIds: ['entity-fed', 'entity-usd'], marketIds: ['market-10-1', 'market-10-2', 'market-10-3'], eventId: 'event-pol-fed-june', title: 'Model: June cut probability drops to 38%', summary: 'Internal macro model incorporating new CPI and jobs data projects 38% probability, down from 55%.', signalType: 'model', timestamp: ago(0.5), noveltyScore: 92, relevanceScore: 95, trustScore: 94 },
  { id: 'signal-10-4', sourceId: 'source-twitter', entityIds: ['entity-fed'], marketIds: ['market-10-1'], eventId: 'event-pol-fed-june', title: 'Fed watchers on X still talking June cut', summary: 'Prominent Fed accounts on X continue to frame June cut as base case despite data shift.', signalType: 'rumor', timestamp: ago(0.4), noveltyScore: 55, relevanceScore: 72, trustScore: 55 },

  // Cluster 11
  { id: 'signal-11-1', sourceId: 'source-polymarket', entityIds: ['entity-labour', 'entity-tory'], marketIds: ['market-11-1', 'market-11-2'], eventId: 'event-pol-uk-election', title: 'Polymarket: Labour majority flat at 74 cents', summary: 'Market has not moved despite wildly divergent polling data released in last 48 hours.', signalType: 'movement', timestamp: ago(5), noveltyScore: 60, relevanceScore: 78, trustScore: 86 },
  { id: 'signal-11-2', sourceId: 'source-twitter', entityIds: ['entity-labour'], marketIds: ['market-11-1'], eventId: 'event-pol-uk-election', title: 'UK political commentators debating poll methodology', summary: 'Active debate on X about YouGov vs Ipsos weighting methods. No consensus emerging.', signalType: 'rumor', timestamp: ago(3), noveltyScore: 55, relevanceScore: 65, trustScore: 55 },
  { id: 'signal-11-3', sourceId: 'source-betfair', entityIds: ['entity-labour', 'entity-tory'], marketIds: ['market-11-1'], eventId: 'event-pol-uk-election', title: 'Betfair liquidity thin on UK election markets', summary: 'Exchange volume on UK election contracts dropped 40% as uncertainty increased.', signalType: 'movement', timestamp: ago(4), noveltyScore: 68, relevanceScore: 72, trustScore: 89 },

  // Cluster 12
  { id: 'signal-12-1', sourceId: 'source-polymarket', entityIds: ['entity-potus'], marketIds: ['market-12-1'], eventId: 'event-pol-eo-timing', title: 'Polymarket: EO contract at 55 cents with wide spread', summary: 'Bid-ask spread widened to 8 cents as resolution ambiguity concerns grow.', signalType: 'movement', timestamp: ago(3), noveltyScore: 72, relevanceScore: 80, trustScore: 86 },
  { id: 'signal-12-2', sourceId: 'source-twitter', entityIds: ['entity-potus'], marketIds: ['market-12-1', 'market-12-2'], eventId: 'event-pol-eo-timing', title: 'Legal analysts disagree on "signed" definition', summary: 'Prominent legal accounts on X debating whether signing ceremony vs. Federal Register counts.', signalType: 'rumor', timestamp: ago(2), noveltyScore: 78, relevanceScore: 75, trustScore: 55 },
  { id: 'signal-12-3', sourceId: 'source-predictit', entityIds: ['entity-potus'], marketIds: ['market-12-2'], eventId: 'event-pol-eo-timing', title: 'PredictIt: EO contract lower at 48 cents', summary: 'PredictIt pricing in more skepticism about resolution criteria being met.', signalType: 'movement', timestamp: ago(2.5), noveltyScore: 55, relevanceScore: 72, trustScore: 72 },

  // Cluster 13
  { id: 'signal-13-1', sourceId: 'source-twitter', entityIds: ['entity-candidate-x'], marketIds: ['market-13-1'], eventId: 'event-pol-primary', title: 'X/Twitter: candidate sentiment surges 400%', summary: 'Viral tweet thread and podcast appearance drove massive social media engagement for dark-horse candidate.', signalType: 'rumor', timestamp: ago(10), noveltyScore: 82, relevanceScore: 60, trustScore: 45 },
  { id: 'signal-13-2', sourceId: 'source-polymarket', entityIds: ['entity-candidate-x'], marketIds: ['market-13-1'], eventId: 'event-pol-primary', title: 'Polymarket: candidate ticks up 3 cents', summary: 'Small price movement potentially driven by social sentiment rather than fundamentals.', signalType: 'movement', timestamp: ago(8), noveltyScore: 55, relevanceScore: 65, trustScore: 86 },
  { id: 'signal-13-3', sourceId: 'source-internal', entityIds: ['entity-candidate-x'], marketIds: ['market-13-1', 'market-13-2'], eventId: 'event-pol-primary', title: 'Model: fundamentals unchanged, sentiment overweight', summary: 'Internal model shows no change in endorsements, polling, or fundraising. Social-only signal.', signalType: 'model', timestamp: ago(6), noveltyScore: 68, relevanceScore: 75, trustScore: 94 },

  // Cluster 14
  { id: 'signal-14-1', sourceId: 'source-betfair', entityIds: ['entity-opec', 'entity-brent'], marketIds: ['market-14-1'], eventId: 'event-macro-oil-shock', title: 'Betfair: Brent >$95 contract jumps to 42 cents', summary: 'OPEC+ surprise production cut drives sharp repricing on oil price event markets.', signalType: 'movement', timestamp: ago(2), noveltyScore: 90, relevanceScore: 92, trustScore: 89 },
  { id: 'signal-14-2', sourceId: 'source-internal', entityIds: ['entity-opec', 'entity-brent'], marketIds: ['market-14-1', 'market-14-2', 'market-14-3'], eventId: 'event-macro-oil-shock', title: 'Model: contagion map shows 6 correlated markets', summary: 'Internal correlation model identifies airline earnings, inflation bets, and gas price contracts as exposed.', signalType: 'model', timestamp: ago(1.5), noveltyScore: 88, relevanceScore: 95, trustScore: 94 },
  { id: 'signal-14-3', sourceId: 'source-action', entityIds: ['entity-opec'], marketIds: ['market-14-2'], eventId: 'event-macro-oil-shock', title: 'Action Network: airline earnings markets lag', summary: 'Analysis noting derivative markets have only partially repriced after oil shock.', signalType: 'news', timestamp: ago(1), noveltyScore: 72, relevanceScore: 82, trustScore: 74 },
  { id: 'signal-14-4', sourceId: 'source-sharp', entityIds: ['entity-brent'], marketIds: ['market-14-1', 'market-14-3'], eventId: 'event-macro-oil-shock', title: 'Sharp action flowing into oil-adjacent event markets', summary: 'Sharp money tracker detects coordinated buying in gas price and energy sector event markets.', signalType: 'movement', timestamp: ago(0.8), noveltyScore: 80, relevanceScore: 85, trustScore: 83 },

  // Cluster 15
  { id: 'signal-15-1', sourceId: 'source-polymarket', entityIds: ['entity-btc', 'entity-sec'], marketIds: ['market-15-1'], eventId: 'event-macro-btc-etf', title: 'Polymarket: BTC ETF approval flat at 68 cents', summary: 'ETF approval contract has not moved despite 6% BTC decline and exchange outflow spike.', signalType: 'movement', timestamp: ago(5), noveltyScore: 72, relevanceScore: 78, trustScore: 86 },
  { id: 'signal-15-2', sourceId: 'source-internal', entityIds: ['entity-btc'], marketIds: ['market-15-1', 'market-15-2'], eventId: 'event-macro-btc-etf', title: 'Model: BTC/event-market correlation broken', summary: 'Internal model detects breakdown in historical BTC price / ETF-approval-odds correlation.', signalType: 'model', timestamp: ago(3), noveltyScore: 78, relevanceScore: 82, trustScore: 94 },
  { id: 'signal-15-3', sourceId: 'source-reddit', entityIds: ['entity-btc', 'entity-sec'], marketIds: ['market-15-1'], eventId: 'event-macro-btc-etf', title: 'Reddit: speculation about SEC timeline change', summary: 'r/sportsbook thread discussing potential SEC delay. Unsubstantiated but gaining traction.', signalType: 'rumor', timestamp: ago(4), noveltyScore: 45, relevanceScore: 55, trustScore: 38 },

  // Cluster 16
  { id: 'signal-16-1', sourceId: 'source-internal', entityIds: ['entity-tech-sector'], marketIds: ['market-16-1', 'market-16-2'], eventId: 'event-macro-tech-earnings', title: 'Model: Q1 tech earnings vol underpriced by 15%', summary: 'Historical analysis of last 10 years shows systematic underpricing of Q1 tech earnings volatility.', signalType: 'model', timestamp: ago(18), noveltyScore: 65, relevanceScore: 72, trustScore: 94 },
  { id: 'signal-16-2', sourceId: 'source-vegas', entityIds: ['entity-tech-sector'], marketIds: ['market-16-1'], eventId: 'event-macro-tech-earnings', title: 'Vegas: AAPL earnings beat priced at 72%', summary: 'Consensus pricing on AAPL earnings beat is in line with historical average but vol is not.', signalType: 'movement', timestamp: ago(12), noveltyScore: 42, relevanceScore: 60, trustScore: 68 },
  { id: 'signal-16-3', sourceId: 'source-athletic', entityIds: ['entity-tech-sector'], marketIds: ['market-16-2'], eventId: 'event-macro-tech-earnings', title: 'The Athletic: "event markets miss earnings vol"', summary: 'Long-form piece on how event market pricing systematically underweights earnings season volatility.', signalType: 'news', timestamp: ago(15), noveltyScore: 55, relevanceScore: 65, trustScore: 88 },
]

// ---------------------------------------------------------------------------
// Evidence
// ---------------------------------------------------------------------------

export const mockEvidence: EvidenceItem[] = [
  // Cluster 1
  { id: 'evidence-1-1', clusterId: 'cluster-1', sourceId: 'source-espn-injury', signalId: 'signal-1-1', stance: 'supports', weight: 0.95, summary: 'Official ESPN injury confirmation — Brown OUT for Game 4.', timestamp: ago(3) },
  { id: 'evidence-1-2', clusterId: 'cluster-1', sourceId: 'source-pinnacle', signalId: 'signal-1-2', stance: 'supports', weight: 0.82, summary: 'Pinnacle spread adjustment confirms partial market response.', timestamp: ago(2.5) },
  { id: 'evidence-1-3', clusterId: 'cluster-1', sourceId: 'source-internal', signalId: 'signal-1-3', stance: 'supports', weight: 0.88, summary: 'Internal model confirms further repricing needed beyond current adjustment.', timestamp: ago(2) },
  { id: 'evidence-1-4', clusterId: 'cluster-1', sourceId: 'source-twitter', signalId: 'signal-1-4', stance: 'contradicts', weight: 0.35, summary: 'Brace-free sighting suggests injury may be less severe, potentially softening urgency.', timestamp: ago(1) },

  // Cluster 2
  { id: 'evidence-2-1', clusterId: 'cluster-2', sourceId: 'source-internal', signalId: 'signal-2-1', stance: 'supports', weight: 0.85, summary: 'Internal minutes data confirms guard usage uplift in playoff games.', timestamp: ago(4) },
  { id: 'evidence-2-2', clusterId: 'cluster-2', sourceId: 'source-sharp', signalId: 'signal-2-2', stance: 'supports', weight: 0.72, summary: 'Sharp money flow on overs confirms market awareness of the inefficiency.', timestamp: ago(3) },
  { id: 'evidence-2-3', clusterId: 'cluster-2', sourceId: 'source-action', signalId: 'signal-2-3', stance: 'neutral', weight: 0.55, summary: 'Action Network analysis provides context but no actionable new data.', timestamp: ago(6) },

  // Cluster 3
  { id: 'evidence-3-1', clusterId: 'cluster-3', sourceId: 'source-twitter', signalId: 'signal-3-1', stance: 'supports', weight: 0.62, summary: 'Multiple beat reporters aligned on Banchero return, but trust tier is medium.', timestamp: ago(2) },
  { id: 'evidence-3-2', clusterId: 'cluster-3', sourceId: 'source-nba-wire', signalId: 'signal-3-2', stance: 'contradicts', weight: 0.90, summary: 'Official wire still lists questionable — direct contradiction to social consensus.', timestamp: ago(1.5) },
  { id: 'evidence-3-3', clusterId: 'cluster-3', sourceId: 'source-pinnacle', signalId: 'signal-3-3', stance: 'supports', weight: 0.78, summary: 'Pinnacle line move suggests market already pricing in the return.', timestamp: ago(1.2) },
  { id: 'evidence-3-4', clusterId: 'cluster-3', sourceId: 'source-reddit', signalId: 'signal-3-4', stance: 'neutral', weight: 0.20, summary: 'Unverified warmup video — low weight, low trust.', timestamp: ago(0.8) },

  // Cluster 4
  { id: 'evidence-4-1', clusterId: 'cluster-4', sourceId: 'source-internal', signalId: 'signal-4-1', stance: 'supports', weight: 0.92, summary: 'Model pace data is the strongest evidence for total repricing.', timestamp: ago(3) },
  { id: 'evidence-4-2', clusterId: 'cluster-4', sourceId: 'source-athletic', signalId: 'signal-4-2', stance: 'supports', weight: 0.72, summary: 'Qualitative analysis confirms pace shift is intentional coaching decision.', timestamp: ago(5) },
  { id: 'evidence-4-3', clusterId: 'cluster-4', sourceId: 'source-consensus', signalId: 'signal-4-3', stance: 'supports', weight: 0.68, summary: 'Stale consensus total reinforces the repricing thesis.', timestamp: ago(2) },
  { id: 'evidence-4-4', clusterId: 'cluster-4', sourceId: 'source-sharp', signalId: 'signal-4-4', stance: 'supports', weight: 0.75, summary: 'Sharp under action aligns with model projection.', timestamp: ago(1.5) },

  // Cluster 5
  { id: 'evidence-5-1', clusterId: 'cluster-5', sourceId: 'source-internal', signalId: 'signal-5-1', stance: 'supports', weight: 0.85, summary: 'Model shows significant divergence from market — but model could also be wrong.', timestamp: ago(6) },
  { id: 'evidence-5-2', clusterId: 'cluster-5', sourceId: 'source-betfair', signalId: 'signal-5-2', stance: 'contradicts', weight: 0.72, summary: 'Exchange drift away from DAL contradicts model view.', timestamp: ago(5) },
  { id: 'evidence-5-3', clusterId: 'cluster-5', sourceId: 'source-vegas', signalId: 'signal-5-3', stance: 'contradicts', weight: 0.58, summary: 'Vegas consensus also contradicts internal model on DAL series.', timestamp: ago(8) },

  // Cluster 6
  { id: 'evidence-6-1', clusterId: 'cluster-6', sourceId: 'source-nfl-wire', signalId: 'signal-6-1', stance: 'neutral', weight: 0.88, summary: 'Official questionable status is ambiguous — could go either way.', timestamp: ago(6) },
  { id: 'evidence-6-2', clusterId: 'cluster-6', sourceId: 'source-twitter', signalId: 'signal-6-2', stance: 'supports', weight: 0.55, summary: 'Positive practice report suggests QB plays, but trust is moderate.', timestamp: ago(3) },
  { id: 'evidence-6-3', clusterId: 'cluster-6', sourceId: 'source-twitter', signalId: 'signal-6-3', stance: 'contradicts', weight: 0.50, summary: 'Conflicting report raises doubt about QB availability.', timestamp: ago(2) },
  { id: 'evidence-6-4', clusterId: 'cluster-6', sourceId: 'source-pinnacle', signalId: 'signal-6-4', stance: 'neutral', weight: 0.78, summary: 'Line volatility confirms market uncertainty, no directional clarity.', timestamp: ago(1) },
  { id: 'evidence-6-5', clusterId: 'cluster-6', sourceId: 'source-sharp', signalId: 'signal-6-5', stance: 'neutral', weight: 0.65, summary: 'Sharp inactivity signals uncertainty, not direction.', timestamp: ago(0.5) },

  // Cluster 7
  { id: 'evidence-7-1', clusterId: 'cluster-7', sourceId: 'source-internal', signalId: 'signal-7-1', stance: 'supports', weight: 0.92, summary: 'Weather model data strongly supports total repricing downward.', timestamp: ago(4) },
  { id: 'evidence-7-2', clusterId: 'cluster-7', sourceId: 'source-action', signalId: 'signal-7-2', stance: 'supports', weight: 0.65, summary: 'Confirms market has not reacted to weather data.', timestamp: ago(3) },
  { id: 'evidence-7-3', clusterId: 'cluster-7', sourceId: 'source-vegas', signalId: 'signal-7-3', stance: 'supports', weight: 0.58, summary: 'Vegas anchoring confirms the stale-total thesis.', timestamp: ago(2) },

  // Cluster 8
  { id: 'evidence-8-1', clusterId: 'cluster-8', sourceId: 'source-sharp', signalId: 'signal-8-1', stance: 'supports', weight: 0.78, summary: 'Sharp money on ATL side is a meaningful signal.', timestamp: ago(6) },
  { id: 'evidence-8-2', clusterId: 'cluster-8', sourceId: 'source-consensus', signalId: 'signal-8-2', stance: 'contradicts', weight: 0.62, summary: 'Public on NO side contradicts sharp signal.', timestamp: ago(5) },
  { id: 'evidence-8-3', clusterId: 'cluster-8', sourceId: 'source-pinnacle', signalId: 'signal-8-3', stance: 'neutral', weight: 0.72, summary: 'Pinnacle not moving suggests balanced or resistant line.', timestamp: ago(4) },

  // Cluster 9
  { id: 'evidence-9-1', clusterId: 'cluster-9', sourceId: 'source-nfl-wire', signalId: 'signal-9-1', stance: 'supports', weight: 0.82, summary: 'Official hire confirms scheme-change catalyst.', timestamp: ago(18) },
  { id: 'evidence-9-2', clusterId: 'cluster-9', sourceId: 'source-athletic', signalId: 'signal-9-2', stance: 'supports', weight: 0.68, summary: 'Analysis supports the scheme-to-production thesis.', timestamp: ago(12) },
  { id: 'evidence-9-3', clusterId: 'cluster-9', sourceId: 'source-internal', signalId: 'signal-9-3', stance: 'supports', weight: 0.75, summary: 'Model confirms moderate uplift but impact is diffuse.', timestamp: ago(8) },

  // Cluster 10
  { id: 'evidence-10-1', clusterId: 'cluster-10', sourceId: 'source-polymarket', signalId: 'signal-10-1', stance: 'contradicts', weight: 0.72, summary: 'Polymarket still pricing in June cut — contradicts new data.', timestamp: ago(1) },
  { id: 'evidence-10-2', clusterId: 'cluster-10', sourceId: 'source-betfair', signalId: 'signal-10-2', stance: 'supports', weight: 0.82, summary: 'Betfair repricing aligns with data shift.', timestamp: ago(0.8) },
  { id: 'evidence-10-3', clusterId: 'cluster-10', sourceId: 'source-internal', signalId: 'signal-10-3', stance: 'supports', weight: 0.90, summary: 'Internal model is the strongest evidence against June cut.', timestamp: ago(0.5) },
  { id: 'evidence-10-4', clusterId: 'cluster-10', sourceId: 'source-twitter', signalId: 'signal-10-4', stance: 'contradicts', weight: 0.35, summary: 'Social narrative still supports June cut but trust is low.', timestamp: ago(0.4) },

  // Cluster 11
  { id: 'evidence-11-1', clusterId: 'cluster-11', sourceId: 'source-polymarket', signalId: 'signal-11-1', stance: 'neutral', weight: 0.65, summary: 'Market stasis itself is evidence of conviction collapse.', timestamp: ago(5) },
  { id: 'evidence-11-2', clusterId: 'cluster-11', sourceId: 'source-twitter', signalId: 'signal-11-2', stance: 'neutral', weight: 0.40, summary: 'Methodology debate adds noise but no clarity.', timestamp: ago(3) },
  { id: 'evidence-11-3', clusterId: 'cluster-11', sourceId: 'source-betfair', signalId: 'signal-11-3', stance: 'supports', weight: 0.72, summary: 'Thin liquidity confirms market uncertainty.', timestamp: ago(4) },

  // Cluster 12
  { id: 'evidence-12-1', clusterId: 'cluster-12', sourceId: 'source-polymarket', signalId: 'signal-12-1', stance: 'supports', weight: 0.75, summary: 'Wide spread on Polymarket confirms resolution ambiguity risk.', timestamp: ago(3) },
  { id: 'evidence-12-2', clusterId: 'cluster-12', sourceId: 'source-twitter', signalId: 'signal-12-2', stance: 'supports', weight: 0.55, summary: 'Legal disagreement adds to ambiguity thesis.', timestamp: ago(2) },
  { id: 'evidence-12-3', clusterId: 'cluster-12', sourceId: 'source-predictit', signalId: 'signal-12-3', stance: 'neutral', weight: 0.60, summary: 'PredictIt price divergence is consistent with ambiguity.', timestamp: ago(2.5) },

  // Cluster 13
  { id: 'evidence-13-1', clusterId: 'cluster-13', sourceId: 'source-twitter', signalId: 'signal-13-1', stance: 'supports', weight: 0.45, summary: 'Social surge is real but trust in social signals is low.', timestamp: ago(10) },
  { id: 'evidence-13-2', clusterId: 'cluster-13', sourceId: 'source-polymarket', signalId: 'signal-13-2', stance: 'neutral', weight: 0.55, summary: 'Small market move could be noise or signal — unclear.', timestamp: ago(8) },
  { id: 'evidence-13-3', clusterId: 'cluster-13', sourceId: 'source-internal', signalId: 'signal-13-3', stance: 'contradicts', weight: 0.88, summary: 'Model shows zero fundamental change — strong contradicts social-driven move.', timestamp: ago(6) },

  // Cluster 14
  { id: 'evidence-14-1', clusterId: 'cluster-14', sourceId: 'source-betfair', signalId: 'signal-14-1', stance: 'supports', weight: 0.85, summary: 'Exchange repricing confirms oil shock is real market event.', timestamp: ago(2) },
  { id: 'evidence-14-2', clusterId: 'cluster-14', sourceId: 'source-internal', signalId: 'signal-14-2', stance: 'supports', weight: 0.92, summary: 'Contagion model is strongest evidence for cross-market exposure.', timestamp: ago(1.5) },
  { id: 'evidence-14-3', clusterId: 'cluster-14', sourceId: 'source-action', signalId: 'signal-14-3', stance: 'supports', weight: 0.68, summary: 'Third-party analysis confirms partial repricing in derivatives.', timestamp: ago(1) },
  { id: 'evidence-14-4', clusterId: 'cluster-14', sourceId: 'source-sharp', signalId: 'signal-14-4', stance: 'supports', weight: 0.78, summary: 'Sharp flow into adjacent markets confirms informed money sees the opportunity.', timestamp: ago(0.8) },

  // Cluster 15
  { id: 'evidence-15-1', clusterId: 'cluster-15', sourceId: 'source-polymarket', signalId: 'signal-15-1', stance: 'supports', weight: 0.72, summary: 'Polymarket stasis despite BTC drop confirms correlation breakdown.', timestamp: ago(5) },
  { id: 'evidence-15-2', clusterId: 'cluster-15', sourceId: 'source-internal', signalId: 'signal-15-2', stance: 'supports', weight: 0.85, summary: 'Model confirms historical BTC/ETF-odds correlation is broken.', timestamp: ago(3) },
  { id: 'evidence-15-3', clusterId: 'cluster-15', sourceId: 'source-reddit', signalId: 'signal-15-3', stance: 'neutral', weight: 0.25, summary: 'Reddit speculation is noise — no weight for thesis.', timestamp: ago(4) },

  // Cluster 16
  { id: 'evidence-16-1', clusterId: 'cluster-16', sourceId: 'source-internal', signalId: 'signal-16-1', stance: 'supports', weight: 0.82, summary: 'Historical vol analysis is compelling but not urgent.', timestamp: ago(18) },
  { id: 'evidence-16-2', clusterId: 'cluster-16', sourceId: 'source-vegas', signalId: 'signal-16-2', stance: 'neutral', weight: 0.50, summary: 'Current pricing is within normal range; vol is the anomaly, not direction.', timestamp: ago(12) },
  { id: 'evidence-16-3', clusterId: 'cluster-16', sourceId: 'source-athletic', signalId: 'signal-16-3', stance: 'supports', weight: 0.62, summary: 'Qualitative analysis aligns with quantitative vol model.', timestamp: ago(15) },
]

// ---------------------------------------------------------------------------
// Exposure Nodes
// ---------------------------------------------------------------------------

export const mockExposure: ExposureNode[] = [
  // Cluster 1
  { id: 'exposure-1-1', clusterId: 'cluster-1', marketId: 'market-1-1', exposureType: 'main', severity: 72, direction: 'short' },
  { id: 'exposure-1-2', clusterId: 'cluster-1', marketId: 'market-1-2', exposureType: 'prop', severity: 85, direction: 'long' },
  { id: 'exposure-1-3', clusterId: 'cluster-1', marketId: 'market-1-3', exposureType: 'main', severity: 65, direction: 'mixed' },

  // Cluster 2
  { id: 'exposure-2-1', clusterId: 'cluster-2', marketId: 'market-2-1', exposureType: 'prop', severity: 78, direction: 'long' },
  { id: 'exposure-2-2', clusterId: 'cluster-2', marketId: 'market-2-2', exposureType: 'prop', severity: 82, direction: 'long' },
  { id: 'exposure-2-3', clusterId: 'cluster-2', marketId: 'market-2-3', exposureType: 'prop', severity: 88, direction: 'long' },

  // Cluster 3
  { id: 'exposure-3-1', clusterId: 'cluster-3', marketId: 'market-3-1', exposureType: 'main', severity: 45, direction: 'short' },

  // Cluster 4
  { id: 'exposure-4-1', clusterId: 'cluster-4', marketId: 'market-4-1', exposureType: 'main', severity: 70, direction: 'long' },
  { id: 'exposure-4-2', clusterId: 'cluster-4', marketId: 'market-4-3', exposureType: 'derivative', severity: 62, direction: 'short' },

  // Cluster 5
  { id: 'exposure-5-1', clusterId: 'cluster-5', marketId: 'market-5-1', exposureType: 'main', severity: 38, direction: 'long' },

  // Cluster 6
  { id: 'exposure-6-1', clusterId: 'cluster-6', marketId: 'market-6-1', exposureType: 'main', severity: 92, direction: 'short' },
  { id: 'exposure-6-2', clusterId: 'cluster-6', marketId: 'market-6-2', exposureType: 'main', severity: 88, direction: 'long' },
  { id: 'exposure-6-3', clusterId: 'cluster-6', marketId: 'market-6-4', exposureType: 'prop', severity: 95, direction: 'long' },

  // Cluster 7
  { id: 'exposure-7-1', clusterId: 'cluster-7', marketId: 'market-7-1', exposureType: 'main', severity: 58, direction: 'long' },

  // Cluster 8
  { id: 'exposure-8-1', clusterId: 'cluster-8', marketId: 'market-8-1', exposureType: 'main', severity: 48, direction: 'mixed' },

  // Cluster 9
  { id: 'exposure-9-1', clusterId: 'cluster-9', marketId: 'market-9-1', exposureType: 'prop', severity: 35, direction: 'long' },

  // Cluster 10
  { id: 'exposure-10-1', clusterId: 'cluster-10', marketId: 'market-10-1', exposureType: 'main', severity: 88, direction: 'long' },
  { id: 'exposure-10-2', clusterId: 'cluster-10', marketId: 'market-10-2', exposureType: 'main', severity: 82, direction: 'long' },

  // Cluster 11
  { id: 'exposure-11-1', clusterId: 'cluster-11', marketId: 'market-11-1', exposureType: 'main', severity: 62, direction: 'long' },

  // Cluster 12
  { id: 'exposure-12-1', clusterId: 'cluster-12', marketId: 'market-12-1', exposureType: 'main', severity: 55, direction: 'mixed' },

  // Cluster 13
  { id: 'exposure-13-1', clusterId: 'cluster-13', marketId: 'market-13-1', exposureType: 'main', severity: 28, direction: 'long' },

  // Cluster 14
  { id: 'exposure-14-1', clusterId: 'cluster-14', marketId: 'market-14-1', exposureType: 'main', severity: 85, direction: 'long' },
  { id: 'exposure-14-2', clusterId: 'cluster-14', marketId: 'market-14-2', exposureType: 'derivative', severity: 78, direction: 'short' },
  { id: 'exposure-14-3', clusterId: 'cluster-14', marketId: 'market-14-3', exposureType: 'derivative', severity: 72, direction: 'long' },

  // Cluster 15
  { id: 'exposure-15-1', clusterId: 'cluster-15', marketId: 'market-15-1', exposureType: 'main', severity: 45, direction: 'long' },

  // Cluster 16
  { id: 'exposure-16-1', clusterId: 'cluster-16', marketId: 'market-16-1', exposureType: 'main', severity: 32, direction: 'mixed' },
]

// ---------------------------------------------------------------------------
// Review Items
// ---------------------------------------------------------------------------

export const mockReviewItems: ReviewItem[] = [
  { id: 'review-1', clusterId: 'cluster-1', assignedTo: 'jchen', priority: 'critical', recommendation: 'review_now', status: 'reviewing', createdAt: ago(5), updatedAt: ago(0.5) },
  { id: 'review-2', clusterId: 'cluster-2', assignedTo: 'agarcia', priority: 'high', recommendation: 'limit', status: 'assigned', createdAt: ago(9), updatedAt: ago(1.2) },
  { id: 'review-3', clusterId: 'cluster-3', priority: 'medium', recommendation: 'monitor', status: 'unassigned', createdAt: ago(3.5), updatedAt: ago(0.8) },
  { id: 'review-4', clusterId: 'cluster-4', assignedTo: 'mwilliams', priority: 'high', recommendation: 'reprice', status: 'reviewing', createdAt: ago(7), updatedAt: ago(1) },
  { id: 'review-5', clusterId: 'cluster-5', priority: 'medium', recommendation: 'monitor', status: 'unassigned', createdAt: ago(13), updatedAt: ago(3) },
  { id: 'review-6', clusterId: 'cluster-6', assignedTo: 'jchen', priority: 'critical', recommendation: 'review_now', status: 'assigned', createdAt: ago(17), updatedAt: ago(0.3) },
  { id: 'review-7', clusterId: 'cluster-7', assignedTo: 'agarcia', priority: 'high', recommendation: 'reprice', status: 'assigned', createdAt: ago(11), updatedAt: ago(2) },
  { id: 'review-8', clusterId: 'cluster-8', priority: 'low', recommendation: 'monitor', status: 'unassigned', createdAt: ago(19), updatedAt: ago(4) },
  { id: 'review-9', clusterId: 'cluster-9', priority: 'low', recommendation: 'no_action', status: 'dismissed', createdAt: ago(21), updatedAt: ago(6) },
  { id: 'review-10', clusterId: 'cluster-10', assignedTo: 'mwilliams', priority: 'critical', recommendation: 'escalate', status: 'reviewing', createdAt: ago(10), updatedAt: ago(0.4) },
  { id: 'review-11', clusterId: 'cluster-11', priority: 'medium', recommendation: 'monitor', status: 'unassigned', createdAt: ago(15), updatedAt: ago(5) },
  { id: 'review-12', clusterId: 'cluster-12', assignedTo: 'agarcia', priority: 'medium', recommendation: 'widen', status: 'assigned', createdAt: ago(8), updatedAt: ago(2.5) },
  { id: 'review-13', clusterId: 'cluster-13', priority: 'low', recommendation: 'monitor', status: 'unassigned', createdAt: ago(19), updatedAt: ago(8) },
  { id: 'review-14', clusterId: 'cluster-14', assignedTo: 'jchen', priority: 'critical', recommendation: 'limit', status: 'reviewing', createdAt: ago(6), updatedAt: ago(0.6) },
  { id: 'review-15', clusterId: 'cluster-15', assignedTo: 'mwilliams', priority: 'medium', recommendation: 'monitor', status: 'assigned', createdAt: ago(14), updatedAt: ago(3) },
  { id: 'review-16', clusterId: 'cluster-16', priority: 'low', recommendation: 'no_action', status: 'unassigned', createdAt: ago(22), updatedAt: ago(10) },
]

// ---------------------------------------------------------------------------
// Alerts
// ---------------------------------------------------------------------------

export const mockAlerts: Alert[] = [
  { id: 'alert-1', clusterId: 'cluster-1', type: 'stale_line', severity: 'critical', title: 'Stale player props after Brown OUT confirmation', body: 'DraftKings Derrick White O 22.5 pts prop has not repriced since Brown injury confirmed 3 hours ago.', isRead: false, createdAt: ago(2) },
  { id: 'alert-2', clusterId: 'cluster-1', type: 'edge_spike', severity: 'high', title: 'Edge spike on BOS/MIA alt lines', body: 'Alt spread and alt total markets show 4-6% edge vs model after Brown news.', isRead: false, createdAt: ago(1.5) },
  { id: 'alert-3', clusterId: 'cluster-6', type: 'contradiction_spike', severity: 'critical', title: 'Contradicting reports on Mahomes availability', body: 'Two tier-2 sources giving opposite signals on QB status. Spread oscillating.', isRead: false, createdAt: ago(1) },
  { id: 'alert-4', clusterId: 'cluster-6', type: 'exposure_threshold', severity: 'critical', title: 'SNF exposure exceeds threshold', body: 'Combined spread + total + prop exposure on SNF game exceeds $850K. QB uncertainty amplifies risk.', isRead: false, createdAt: ago(0.5) },
  { id: 'alert-5', clusterId: 'cluster-10', type: 'edge_spike', severity: 'critical', title: 'Fed rate cut market divergence widening', body: 'Polymarket-Betfair gap on June cut now 14 cents. Internal model at 38%. Escalation recommended.', isRead: false, createdAt: ago(0.4) },
  { id: 'alert-6', clusterId: 'cluster-10', type: 'trust_collapse', severity: 'high', title: 'Narrative trust eroding on June cut', body: 'New data fundamentally contradicts dominant June-cut narrative. Trust in consensus dropping.', isRead: false, createdAt: ago(0.6) },
  { id: 'alert-7', clusterId: 'cluster-4', type: 'stale_line', severity: 'high', title: 'BOS/MIL total stale after pace shift', body: 'Game total at 222.5 has not adjusted despite two consecutive low-scoring games and model projection.', isRead: false, createdAt: ago(1.5) },
  { id: 'alert-8', clusterId: 'cluster-14', type: 'exposure_threshold', severity: 'critical', title: 'Oil shock cross-market exposure alert', body: 'Correlated exposure across 6 derivative markets totals $2.4M notional. Limit action recommended.', isRead: false, createdAt: ago(0.8) },
  { id: 'alert-9', clusterId: 'cluster-14', type: 'edge_spike', severity: 'high', title: 'Derivative markets lagging oil repricing', body: 'Airline earnings and gas price contracts only partially repriced after 8% Brent spike.', isRead: true, createdAt: ago(1.2) },
  { id: 'alert-10', clusterId: 'cluster-2', type: 'exposure_threshold', severity: 'high', title: 'Correlated prop exposure in DAL/OKC', body: 'Guard minutes uplift creates correlated risk across 14 open player prop markets.', isRead: true, createdAt: ago(2) },
  { id: 'alert-11', clusterId: 'cluster-7', type: 'stale_line', severity: 'high', title: 'DEN/BUF total ignoring weather data', body: 'Total at 45.5-46 despite NOAA projecting 25mph sustained winds. Historical under rate 78%.', isRead: false, createdAt: ago(2.5) },
  { id: 'alert-12', clusterId: 'cluster-3', type: 'confidence_upgrade', severity: 'medium', title: 'Social consensus strengthening on Banchero return', body: 'Third beat reporter confirms Banchero expected to start. Confidence rising but official wire silent.', isRead: true, createdAt: ago(1) },
  { id: 'alert-13', clusterId: 'cluster-11', type: 'contradiction_spike', severity: 'medium', title: 'UK polling divergence at 12-point spread', body: 'YouGov, Ipsos, and Savanta showing wildly different results. Market frozen.', isRead: true, createdAt: ago(4) },
  { id: 'alert-14', clusterId: 'cluster-12', type: 'review_sla', severity: 'medium', title: 'EO timing review approaching SLA', body: 'Review item for cluster-12 has been in assigned status for 6 hours without resolution.', isRead: false, createdAt: ago(2) },
  { id: 'alert-15', clusterId: 'cluster-5', type: 'contradiction_spike', severity: 'medium', title: 'Model vs market divergence on DAL/OKC series', body: 'Internal model 14 points above market on DAL series win probability. High contradiction.', isRead: true, createdAt: ago(5) },
  { id: 'alert-16', clusterId: 'cluster-8', type: 'status_change', severity: 'low', title: 'TNF sharp/public divergence noted', body: 'Sharp-vs-public split on TNF spread flagged for monitoring. No immediate action required.', isRead: true, createdAt: ago(5) },
  { id: 'alert-17', clusterId: 'cluster-15', type: 'stale_line', severity: 'medium', title: 'BTC/ETF event markets stale', body: 'BTC down 6% but ETF approval and SEC action markets have not moved. Correlation broken.', isRead: false, createdAt: ago(3) },
  { id: 'alert-18', clusterId: 'cluster-13', type: 'trust_collapse', severity: 'low', title: 'Social sentiment overweight on primary candidate', body: 'Social surge not backed by fundamentals. Trust in social-driven pricing is low.', isRead: true, createdAt: ago(7) },
  { id: 'alert-19', clusterId: 'cluster-9', type: 'status_change', severity: 'low', title: 'CHI coaching change cluster dismissed', body: 'Review item dismissed — impact is moderate and diffuse. Monitoring only.', isRead: true, createdAt: ago(6) },
  { id: 'alert-20', clusterId: 'cluster-16', type: 'confidence_upgrade', severity: 'low', title: 'Tech earnings vol thesis confidence stable', body: 'Historical analysis holds but no new catalysts. Low priority.', isRead: true, createdAt: ago(10) },
]

// ---------------------------------------------------------------------------
// Audit Records (6-8 per cluster)
// ---------------------------------------------------------------------------

function makeAudit(
  clusterId: string,
  clusterNum: number,
  entries: Array<{
    engine: AuditRecord['engine']
    action: string
    reason: string
    hoursAgo: number
  }>,
): AuditRecord[] {
  return entries.map((e, i) => ({
    id: `audit-${clusterNum}-${i + 1}`,
    clusterId,
    engine: e.engine,
    action: e.action,
    reason: e.reason,
    timestamp: ago(e.hoursAgo),
    traceHash: `0x${clusterNum.toString(16).padStart(2, '0')}${(i + 1).toString(16).padStart(2, '0')}${Math.random().toString(16).slice(2, 10)}`,
  }))
}

export const mockAuditRecords: AuditRecord[] = [
  // Cluster 1
  ...makeAudit('cluster-1', 1, [
    { engine: 'mercury', action: 'signal_ingested', reason: 'ESPN injury feed ingested Brown OUT signal', hoursAgo: 3 },
    { engine: 'meteor', action: 'entity_extracted', reason: 'Extracted Jaylen Brown, BOS, MIA entities from injury signal', hoursAgo: 2.9 },
    { engine: 'comet', action: 'signal_linked', reason: 'Linked injury signal to BOS/MIA Game 4 event and 3 markets', hoursAgo: 2.8 },
    { engine: 'nebula', action: 'cluster_created', reason: 'New thesis cluster formed around Brown injury + market staleness', hoursAgo: 2.7 },
    { engine: 'pulsar', action: 'trust_scored', reason: 'Trust score 88 — elite source, direct official confirmation', hoursAgo: 2.6 },
    { engine: 'quasar', action: 'vulnerability_scored', reason: 'Vulnerability 82 — high due to stale props and confirmed catalyst', hoursAgo: 2.5 },
    { engine: 'aurora', action: 'recommendation_generated', reason: 'Recommendation: review_now — confirmed injury with incomplete reprice', hoursAgo: 2.4 },
    { engine: 'heimdall', action: 'alert_emitted', reason: 'Emitted stale_line alert for DraftKings player props', hoursAgo: 2 },
  ]),
  // Cluster 2
  ...makeAudit('cluster-2', 2, [
    { engine: 'mercury', action: 'signal_ingested', reason: 'Internal model detected guard minutes uplift in DAL/OKC', hoursAgo: 4 },
    { engine: 'meteor', action: 'entity_extracted', reason: 'Extracted Luka, SGA, DAL, OKC entities', hoursAgo: 3.9 },
    { engine: 'comet', action: 'signal_linked', reason: 'Linked minutes signal to 3 player prop markets', hoursAgo: 3.8 },
    { engine: 'nebula', action: 'cluster_created', reason: 'Cluster formed around correlated prop risk from minutes creep', hoursAgo: 3.7 },
    { engine: 'pulsar', action: 'trust_scored', reason: 'Trust 72 — internal model high, but prop correlation is uncertain', hoursAgo: 3.5 },
    { engine: 'quasar', action: 'vulnerability_scored', reason: 'Vulnerability 71 — meaningful but not confirmed catalyst', hoursAgo: 3.3 },
    { engine: 'aurora', action: 'recommendation_generated', reason: 'Recommendation: limit — reduce exposure on correlated props', hoursAgo: 3 },
  ]),
  // Cluster 3
  ...makeAudit('cluster-3', 3, [
    { engine: 'mercury', action: 'signal_ingested', reason: 'Twitter signals ingested from 3 beat reporters on Banchero', hoursAgo: 2 },
    { engine: 'meteor', action: 'entity_extracted', reason: 'Extracted Paolo Banchero, ORL, CLE entities', hoursAgo: 1.9 },
    { engine: 'comet', action: 'signal_linked', reason: 'Linked social signals to ORL/CLE spread and moneyline', hoursAgo: 1.8 },
    { engine: 'nebula', action: 'cluster_created', reason: 'Cluster formed: social consensus vs official wire gap', hoursAgo: 1.7 },
    { engine: 'pulsar', action: 'trust_scored', reason: 'Trust 48 — social sources medium, official wire contradicts', hoursAgo: 1.5 },
    { engine: 'quasar', action: 'vulnerability_scored', reason: 'Vulnerability 64 — market priced in but unconfirmed', hoursAgo: 1.3 },
    { engine: 'aurora', action: 'recommendation_generated', reason: 'Recommendation: monitor — wait for official confirmation', hoursAgo: 1.2 },
    { engine: 'heimdall', action: 'alert_emitted', reason: 'Confidence upgrade alert as third reporter confirms', hoursAgo: 1 },
  ]),
  // Cluster 4
  ...makeAudit('cluster-4', 4, [
    { engine: 'mercury', action: 'signal_ingested', reason: 'Internal pace model flagged MIL slowdown', hoursAgo: 3 },
    { engine: 'meteor', action: 'entity_extracted', reason: 'Extracted BOS, MIL entities', hoursAgo: 2.9 },
    { engine: 'comet', action: 'signal_linked', reason: 'Linked pace signal to BOS/MIL Game 3 total markets', hoursAgo: 2.8 },
    { engine: 'nebula', action: 'cluster_created', reason: 'Cluster: stale total despite confirmed pace shift', hoursAgo: 2.7 },
    { engine: 'quasar', action: 'vulnerability_scored', reason: 'Vulnerability 77 — model and sharp money aligned on under', hoursAgo: 2.5 },
    { engine: 'aurora', action: 'recommendation_generated', reason: 'Recommendation: reprice — strong evidence total is stale', hoursAgo: 2.3 },
    { engine: 'heimdall', action: 'alert_emitted', reason: 'Stale line alert on BOS/MIL total', hoursAgo: 1.5 },
  ]),
  // Cluster 5
  ...makeAudit('cluster-5', 5, [
    { engine: 'mercury', action: 'signal_ingested', reason: 'Internal model flagged DAL series overpriced at +135', hoursAgo: 6 },
    { engine: 'nebula', action: 'cluster_created', reason: 'Cluster: model vs market divergence on DAL/OKC series', hoursAgo: 5.8 },
    { engine: 'pulsar', action: 'trust_scored', reason: 'Trust 56 — high contradiction undermines directional confidence', hoursAgo: 5.5 },
    { engine: 'quasar', action: 'vulnerability_scored', reason: 'Vulnerability 55 — moderate, unclear which side is right', hoursAgo: 5.2 },
    { engine: 'aurora', action: 'recommendation_generated', reason: 'Recommendation: monitor — insufficient conviction to act', hoursAgo: 5 },
    { engine: 'heimdall', action: 'alert_emitted', reason: 'Contradiction spike alert on DAL/OKC series pricing', hoursAgo: 5 },
  ]),
  // Cluster 6
  ...makeAudit('cluster-6', 6, [
    { engine: 'mercury', action: 'signal_ingested', reason: 'NFL wire: Mahomes listed questionable with ankle', hoursAgo: 6 },
    { engine: 'meteor', action: 'entity_extracted', reason: 'Extracted Mahomes, KC, BUF entities', hoursAgo: 5.9 },
    { engine: 'comet', action: 'signal_linked', reason: 'Linked QB status to 4 SNF markets including player props', hoursAgo: 5.8 },
    { engine: 'nebula', action: 'cluster_created', reason: 'Cluster: QB availability ambiguity with high exposure', hoursAgo: 5.5 },
    { engine: 'pulsar', action: 'trust_scored', reason: 'Trust 62 — official source ambiguous, social sources conflicting', hoursAgo: 3 },
    { engine: 'quasar', action: 'vulnerability_scored', reason: 'Vulnerability 86 — very high due to exposure and uncertainty', hoursAgo: 2 },
    { engine: 'aurora', action: 'recommendation_generated', reason: 'Recommendation: review_now — exposure too high for current uncertainty', hoursAgo: 1.5 },
    { engine: 'heimdall', action: 'alert_emitted', reason: 'Exposure threshold breached on SNF game. Contradiction spike alert.', hoursAgo: 0.5 },
  ]),
  // Cluster 7
  ...makeAudit('cluster-7', 7, [
    { engine: 'mercury', action: 'signal_ingested', reason: 'NOAA weather data ingested via internal model', hoursAgo: 4 },
    { engine: 'comet', action: 'signal_linked', reason: 'Linked weather signal to DEN/BUF total markets', hoursAgo: 3.8 },
    { engine: 'nebula', action: 'cluster_created', reason: 'Cluster: weather impact not priced into totals', hoursAgo: 3.5 },
    { engine: 'pulsar', action: 'trust_scored', reason: 'Trust 82 — NOAA model is reliable, historical data strong', hoursAgo: 3.2 },
    { engine: 'quasar', action: 'vulnerability_scored', reason: 'Vulnerability 68 — clear mispricing but moderate exposure', hoursAgo: 3 },
    { engine: 'aurora', action: 'recommendation_generated', reason: 'Recommendation: reprice — data supports lower total', hoursAgo: 2.8 },
    { engine: 'heimdall', action: 'alert_emitted', reason: 'Stale line alert on DEN/BUF total', hoursAgo: 2.5 },
  ]),
  // Cluster 8
  ...makeAudit('cluster-8', 8, [
    { engine: 'mercury', action: 'signal_ingested', reason: 'Sharp money tracker detected ATL-side dollar flow', hoursAgo: 6 },
    { engine: 'nebula', action: 'cluster_created', reason: 'Cluster: sharp vs public divergence on TNF', hoursAgo: 5.5 },
    { engine: 'pulsar', action: 'trust_scored', reason: 'Trust 65 — sharp signal meaningful but line has not moved', hoursAgo: 5 },
    { engine: 'quasar', action: 'vulnerability_scored', reason: 'Vulnerability 62 — divergence present but exposure moderate', hoursAgo: 4.5 },
    { engine: 'aurora', action: 'recommendation_generated', reason: 'Recommendation: monitor — sharp signal noted but no action needed', hoursAgo: 4 },
    { engine: 'heimdall', action: 'alert_emitted', reason: 'Status change alert: sharp/public divergence flagged', hoursAgo: 5 },
  ]),
  // Cluster 9
  ...makeAudit('cluster-9', 9, [
    { engine: 'mercury', action: 'signal_ingested', reason: 'NFL wire confirms CHI OC hire', hoursAgo: 18 },
    { engine: 'meteor', action: 'entity_extracted', reason: 'Extracted CHI entity', hoursAgo: 17.8 },
    { engine: 'nebula', action: 'cluster_created', reason: 'Cluster: coaching change scheme ripple on rushing props', hoursAgo: 16 },
    { engine: 'quasar', action: 'vulnerability_scored', reason: 'Vulnerability 59 — moderate impact, diffuse across positions', hoursAgo: 12 },
    { engine: 'aurora', action: 'recommendation_generated', reason: 'Recommendation: no_action — impact too diffuse for targeted action', hoursAgo: 10 },
    { engine: 'heimdall', action: 'alert_emitted', reason: 'Status change: review item dismissed after low impact assessment', hoursAgo: 6 },
  ]),
  // Cluster 10
  ...makeAudit('cluster-10', 10, [
    { engine: 'mercury', action: 'signal_ingested', reason: 'CPI data ingested; model repriced June cut probability', hoursAgo: 1 },
    { engine: 'meteor', action: 'entity_extracted', reason: 'Extracted Fed, USD entities', hoursAgo: 0.9 },
    { engine: 'comet', action: 'signal_linked', reason: 'Linked CPI signal to Polymarket, Betfair, PredictIt contracts', hoursAgo: 0.85 },
    { engine: 'nebula', action: 'cluster_updated', reason: 'Cluster updated with new CPI evidence; urgency increased', hoursAgo: 0.8 },
    { engine: 'pulsar', action: 'trust_scored', reason: 'Trust 76 — internal model and Betfair aligned, Polymarket lagging', hoursAgo: 0.7 },
    { engine: 'quasar', action: 'vulnerability_scored', reason: 'Vulnerability 88 — highest among active clusters; major repricing gap', hoursAgo: 0.6 },
    { engine: 'aurora', action: 'recommendation_generated', reason: 'Recommendation: escalate — narrative lag creating systemic mispricing risk', hoursAgo: 0.5 },
    { engine: 'heimdall', action: 'alert_emitted', reason: 'Edge spike + trust collapse alerts on June rate cut markets', hoursAgo: 0.4 },
  ]),
  // Cluster 11
  ...makeAudit('cluster-11', 11, [
    { engine: 'mercury', action: 'signal_ingested', reason: 'UK polling data ingested from three sources', hoursAgo: 5 },
    { engine: 'nebula', action: 'cluster_created', reason: 'Cluster: polling divergence creating conviction collapse', hoursAgo: 4.8 },
    { engine: 'pulsar', action: 'trust_scored', reason: 'Trust 42 — methodology disagreements undermine all sources', hoursAgo: 4.5 },
    { engine: 'quasar', action: 'vulnerability_scored', reason: 'Vulnerability 74 — high contradiction, market frozen', hoursAgo: 4.2 },
    { engine: 'aurora', action: 'recommendation_generated', reason: 'Recommendation: hold — no clear direction, avoid action', hoursAgo: 4 },
    { engine: 'heimdall', action: 'alert_emitted', reason: 'Contradiction spike alert on UK election markets', hoursAgo: 4 },
  ]),
  // Cluster 12
  ...makeAudit('cluster-12', 12, [
    { engine: 'mercury', action: 'signal_ingested', reason: 'Polymarket spread widening detected on EO contract', hoursAgo: 3 },
    { engine: 'comet', action: 'signal_linked', reason: 'Linked resolution-ambiguity signals to EO timing markets', hoursAgo: 2.8 },
    { engine: 'nebula', action: 'cluster_created', reason: 'Cluster: resolution criteria ambiguity risk', hoursAgo: 2.6 },
    { engine: 'pulsar', action: 'trust_scored', reason: 'Trust 60 — legal sources disagree, no clear authority', hoursAgo: 2.4 },
    { engine: 'quasar', action: 'vulnerability_scored', reason: 'Vulnerability 66 — moderate risk from resolution ambiguity', hoursAgo: 2.2 },
    { engine: 'aurora', action: 'recommendation_generated', reason: 'Recommendation: widen — increase spread to account for resolution risk', hoursAgo: 2 },
    { engine: 'heimdall', action: 'alert_emitted', reason: 'Review SLA alert: assigned item approaching time limit', hoursAgo: 2 },
  ]),
  // Cluster 13
  ...makeAudit('cluster-13', 13, [
    { engine: 'mercury', action: 'signal_ingested', reason: 'Twitter sentiment spike detected on primary candidate', hoursAgo: 10 },
    { engine: 'nebula', action: 'cluster_created', reason: 'Cluster: social sentiment overweight vs fundamentals', hoursAgo: 9.5 },
    { engine: 'pulsar', action: 'trust_scored', reason: 'Trust 35 — social-only signal with no fundamental backing', hoursAgo: 9 },
    { engine: 'quasar', action: 'vulnerability_scored', reason: 'Vulnerability 52 — low exposure, low urgency', hoursAgo: 8.5 },
    { engine: 'aurora', action: 'recommendation_generated', reason: 'Recommendation: hold — no action on social-only signal', hoursAgo: 8 },
    { engine: 'heimdall', action: 'alert_emitted', reason: 'Trust collapse alert: social sentiment not backed by fundamentals', hoursAgo: 7 },
  ]),
  // Cluster 14
  ...makeAudit('cluster-14', 14, [
    { engine: 'mercury', action: 'signal_ingested', reason: 'Betfair oil price event markets spiked after OPEC+ announcement', hoursAgo: 2 },
    { engine: 'meteor', action: 'entity_extracted', reason: 'Extracted OPEC, Brent crude entities', hoursAgo: 1.9 },
    { engine: 'comet', action: 'signal_linked', reason: 'Linked oil shock to 6 correlated derivative markets', hoursAgo: 1.8 },
    { engine: 'nebula', action: 'cluster_created', reason: 'Cluster: cross-market contagion from oil shock', hoursAgo: 1.7 },
    { engine: 'pulsar', action: 'trust_scored', reason: 'Trust 75 — exchange data reliable, contagion model validated', hoursAgo: 1.5 },
    { engine: 'quasar', action: 'vulnerability_scored', reason: 'Vulnerability 79 — high exposure across multiple correlated markets', hoursAgo: 1.3 },
    { engine: 'aurora', action: 'recommendation_generated', reason: 'Recommendation: limit — reduce correlated exposure immediately', hoursAgo: 1 },
    { engine: 'heimdall', action: 'alert_emitted', reason: 'Exposure threshold alert: $2.4M notional across 6 markets', hoursAgo: 0.8 },
  ]),
  // Cluster 15
  ...makeAudit('cluster-15', 15, [
    { engine: 'mercury', action: 'signal_ingested', reason: 'Polymarket BTC ETF contract stasis detected', hoursAgo: 5 },
    { engine: 'comet', action: 'signal_linked', reason: 'Linked BTC price move to ETF and SEC event markets', hoursAgo: 4.5 },
    { engine: 'nebula', action: 'cluster_created', reason: 'Cluster: crypto correlation breakdown in event markets', hoursAgo: 4 },
    { engine: 'pulsar', action: 'trust_scored', reason: 'Trust 55 — model detects breakdown but low liquidity complicates', hoursAgo: 3.5 },
    { engine: 'quasar', action: 'vulnerability_scored', reason: 'Vulnerability 61 — moderate, amplified by low liquidity', hoursAgo: 3.2 },
    { engine: 'aurora', action: 'recommendation_generated', reason: 'Recommendation: monitor — watch for liquidity improvement', hoursAgo: 3 },
  ]),
  // Cluster 16
  ...makeAudit('cluster-16', 16, [
    { engine: 'mercury', action: 'signal_ingested', reason: 'Internal model flagged Q1 tech earnings vol underpricing', hoursAgo: 18 },
    { engine: 'nebula', action: 'cluster_created', reason: 'Cluster: systematic earnings vol underpricing in tech sector', hoursAgo: 17 },
    { engine: 'pulsar', action: 'trust_scored', reason: 'Trust 70 — historical analysis strong but not immediately actionable', hoursAgo: 16 },
    { engine: 'quasar', action: 'vulnerability_scored', reason: 'Vulnerability 56 — present but low urgency', hoursAgo: 15 },
    { engine: 'aurora', action: 'recommendation_generated', reason: 'Recommendation: no_action — persistent but low-priority edge', hoursAgo: 14 },
    { engine: 'heimdall', action: 'alert_emitted', reason: 'Confidence upgrade: tech earnings vol thesis remains stable', hoursAgo: 10 },
  ]),
]

// ---------------------------------------------------------------------------
// Thesis Details (per-cluster metadata + timeline)
// ---------------------------------------------------------------------------

export const mockThesisDetails: Record<
  string,
  {
    recommendationReason: string
    trustSummary: string
    contradictionSummary: string
    timeline: TimelineEvent[]
  }
> = {
  'cluster-1': {
    recommendationReason:
      'Confirmed injury from an elite source with incomplete market repricing across player props and alt lines. Immediate review is needed to adjust stale markets.',
    trustSummary:
      'Trust score is high (88) because the primary signal comes from ESPN, an elite official source. Secondary signals from Pinnacle and internal model reinforce.',
    contradictionSummary:
      'Minimal contradiction (22). Only the Twitter sighting of Brown without a brace provides minor pushback, but it does not negate the OUT designation.',
    timeline: [
      { ts: ago(6), label: 'Cluster created', detail: 'Nebula formed thesis around Brown injury reports', kind: 'cluster' },
      { ts: ago(3), label: 'ESPN confirms Brown OUT', detail: 'Official ESPN injury report: right knee contusion, out for Game 4', kind: 'signal' },
      { ts: ago(2.5), label: 'Pinnacle adjusts spread', detail: 'BOS spread moves from -7 to -5.5', kind: 'market_move' },
      { ts: ago(2), label: 'Internal model reprices', detail: 'Model projects BOS -4 without Brown', kind: 'signal' },
      { ts: ago(2), label: 'Stale line alert', detail: 'DraftKings player props flagged as stale', kind: 'alert' },
      { ts: ago(1.5), label: 'Edge spike detected', detail: 'Alt lines show 4-6% edge vs model', kind: 'alert' },
      { ts: ago(1), label: 'Beat reporter update', detail: 'Shams reports Brown walking without brace', kind: 'signal' },
      { ts: ago(0.5), label: 'Review in progress', detail: 'jchen reviewing cluster with review_now recommendation', kind: 'action' },
    ],
  },
  'cluster-2': {
    recommendationReason:
      'Guard minutes uplift creates correlated exposure across 14 open player prop markets. Limiting exposure reduces tail risk from simultaneous over-hits.',
    trustSummary:
      'Trust is moderate (72). Internal model data is strong, but the correlation thesis across props introduces uncertainty in magnitude.',
    contradictionSummary:
      'Moderate contradiction (38). Some props may already reflect minutes shift; market efficiency could be higher than model suggests.',
    timeline: [
      { ts: ago(10), label: 'Cluster created', detail: 'Minutes uplift pattern detected in DAL/OKC series', kind: 'cluster' },
      { ts: ago(4), label: 'Model flags minutes trend', detail: 'Guard minutes +8% above regular-season average', kind: 'signal' },
      { ts: ago(3), label: 'Sharp action detected', detail: 'Coordinated over action on Luka props across 4 books', kind: 'signal' },
      { ts: ago(2), label: 'Exposure alert', detail: 'Correlated prop exposure flagged across 14 markets', kind: 'alert' },
      { ts: ago(1.2), label: 'Review assigned', detail: 'agarcia assigned to review correlated prop risk', kind: 'action' },
    ],
  },
  'cluster-3': {
    recommendationReason:
      'Market has priced in Banchero return based on social signals, but the official wire has not confirmed. Monitoring is appropriate until official status drops.',
    trustSummary:
      'Trust is low (48) because the thesis rests on social-tier sources. Official wire directly contradicts, creating a trust gap.',
    contradictionSummary:
      'High contradiction (61). Beat reporters say he plays; the NBA wire says questionable. Market has sided with social sources, creating reversion risk.',
    timeline: [
      { ts: ago(4), label: 'Cluster created', detail: 'Social signals about Banchero return detected', kind: 'cluster' },
      { ts: ago(2), label: 'Beat reporters tweet', detail: 'Three ORL beat reporters confirm Banchero expected to start', kind: 'signal' },
      { ts: ago(1.5), label: 'Official wire: questionable', detail: 'NBA wire still lists Banchero as questionable', kind: 'signal' },
      { ts: ago(1.2), label: 'Line moves', detail: 'Pinnacle moves ORL from +6 to +3.5', kind: 'market_move' },
      { ts: ago(1), label: 'Confidence upgrade alert', detail: 'Third reporter confirms, confidence rising', kind: 'alert' },
      { ts: ago(0.8), label: 'Warmup video surfaces', detail: 'Reddit users share unverified warmup video', kind: 'signal' },
    ],
  },
  'cluster-4': {
    recommendationReason:
      'Strong alignment between internal pace model, coaching analysis, and sharp money on the under. Game total should be repriced 6-7 points lower.',
    trustSummary:
      'Trust is solid (79). Internal model, The Athletic analysis, and sharp money all converge. Consensus market stasis is the outlier.',
    contradictionSummary:
      'Low contradiction (30). Only the unchanged consensus total contradicts; no fundamental counter-argument has emerged.',
    timeline: [
      { ts: ago(8), label: 'Cluster created', detail: 'Pace shift detected in BOS/MIL series', kind: 'cluster' },
      { ts: ago(5), label: 'The Athletic analysis', detail: 'Doc Rivers grind-it-out pace confirmed in detailed article', kind: 'signal' },
      { ts: ago(3), label: 'Model quantifies impact', detail: 'MIL pace down 6.2 possessions per game in series', kind: 'signal' },
      { ts: ago(2), label: 'Total still stale', detail: 'Consensus total stuck at 222-223', kind: 'market_move' },
      { ts: ago(1.5), label: 'Sharp under action', detail: '65% of sharp money on under alt totals', kind: 'signal' },
      { ts: ago(1.5), label: 'Stale line alert', detail: 'BOS/MIL total flagged as stale', kind: 'alert' },
      { ts: ago(1), label: 'Review in progress', detail: 'mwilliams reviewing with reprice recommendation', kind: 'action' },
    ],
  },
  'cluster-5': {
    recommendationReason:
      'Model diverges 14 points from market on DAL series, but market and exchange data both lean the other way. Insufficient conviction to act; monitoring is prudent.',
    trustSummary:
      'Trust is moderate (56). Internal model has high base trust, but the magnitude of disagreement with market reduces net conviction.',
    contradictionSummary:
      'High contradiction (72). Model says DAL, market and exchange say OKC. Neither side has a clear edge in supporting evidence.',
    timeline: [
      { ts: ago(14), label: 'Cluster created', detail: 'Model vs market divergence detected on DAL/OKC series', kind: 'cluster' },
      { ts: ago(6), label: 'Model flags 14-point gap', detail: 'Internal model: DAL 58% vs market 44%', kind: 'signal' },
      { ts: ago(5), label: 'Betfair drifts away from DAL', detail: 'Exchange price moves from +120 to +128', kind: 'market_move' },
      { ts: ago(5), label: 'Contradiction alert', detail: 'Model vs market divergence flagged', kind: 'alert' },
      { ts: ago(3), label: 'Vegas confirms OKC lean', detail: 'Majority of books favor OKC', kind: 'signal' },
    ],
  },
  'cluster-6': {
    recommendationReason:
      'QB availability is unresolved with conflicting reports, and exposure on the SNF game exceeds $850K across spread, total, and props. Immediate review is critical.',
    trustSummary:
      'Trust is moderate (62). Official wire is ambiguous (questionable), and social sources directly conflict with each other.',
    contradictionSummary:
      'Moderate contradiction (45). One reporter says Mahomes looks good; another says ankle is not right. Official status is ambiguous.',
    timeline: [
      { ts: ago(18), label: 'Cluster created', detail: 'Mahomes questionable tag detected on NFL wire', kind: 'cluster' },
      { ts: ago(6), label: 'Official: questionable', detail: 'LP/DNP/LP practice pattern, listed questionable', kind: 'signal' },
      { ts: ago(3), label: 'Positive practice report', detail: 'RapSheet: Mahomes looked like himself in 11-on-11', kind: 'signal' },
      { ts: ago(2), label: 'Conflicting report', detail: 'Local reporter: ankle not right, game-time decision', kind: 'signal' },
      { ts: ago(1), label: 'Line oscillates', detail: 'Pinnacle spread: -3 to -2 to -3', kind: 'market_move' },
      { ts: ago(0.5), label: 'Sharp money waiting', detail: 'Unusual absence of sharp action on SNF', kind: 'signal' },
      { ts: ago(0.5), label: 'Exposure breach', detail: 'Combined SNF exposure exceeds $850K threshold', kind: 'alert' },
      { ts: ago(0.3), label: 'Review escalated', detail: 'jchen assigned critical review', kind: 'action' },
    ],
  },
  'cluster-7': {
    recommendationReason:
      'NOAA weather data strongly supports repricing DEN/BUF total downward. Historical under-rate of 78% in similar conditions provides high confidence.',
    trustSummary:
      'Trust is high (82). NOAA weather models are reliable, and historical data provides a strong statistical basis.',
    contradictionSummary:
      'Very low contradiction (18). No counter-evidence exists; the market simply has not reacted to weather data.',
    timeline: [
      { ts: ago(12), label: 'Cluster created', detail: 'Weather model data flagged for DEN/BUF game', kind: 'cluster' },
      { ts: ago(4), label: 'NOAA data ingested', detail: '25mph sustained winds, gusts to 40mph projected', kind: 'signal' },
      { ts: ago(3), label: 'Action Network reports', detail: 'Totals flat despite weather forecast', kind: 'signal' },
      { ts: ago(2.5), label: 'Stale line alert', detail: 'DEN/BUF total flagged as stale', kind: 'alert' },
      { ts: ago(2), label: 'Vegas still anchored', detail: 'Consensus shows no movement', kind: 'market_move' },
    ],
  },
  'cluster-8': {
    recommendationReason:
      'Sharp-vs-public divergence is a monitoring signal, not an action trigger. Line has not moved, suggesting balanced exposure or market resistance.',
    trustSummary:
      'Trust is moderate (65). Sharp money signal is meaningful but contradicted by public flow and unmoved line.',
    contradictionSummary:
      'Moderate contradiction (55). Sharp money on ATL, public on NO, line unmoved. Classic standoff scenario.',
    timeline: [
      { ts: ago(20), label: 'Cluster created', detail: 'Sharp vs public split detected on TNF', kind: 'cluster' },
      { ts: ago(6), label: 'Sharp flow detected', detail: '72% of dollars on ATL +3.5', kind: 'signal' },
      { ts: ago(5), label: 'Public consensus noted', detail: '68% of tickets on NO -3.5', kind: 'signal' },
      { ts: ago(5), label: 'Status change alert', detail: 'Sharp/public divergence flagged', kind: 'alert' },
      { ts: ago(4), label: 'Line holds', detail: 'Pinnacle unmoved at 3.5', kind: 'market_move' },
    ],
  },
  'cluster-9': {
    recommendationReason:
      'Coaching change impact is real but diffuse across multiple positions. No single market is mispriced enough to warrant targeted action.',
    trustSummary:
      'Trust is moderate (58). Official hire is confirmed, but scheme-to-production translation is inherently uncertain.',
    contradictionSummary:
      'Moderate contradiction (42). Scheme change could boost run game but hurt passing props. Net direction is unclear.',
    timeline: [
      { ts: ago(22), label: 'Cluster created', detail: 'CHI OC hire detected on NFL wire', kind: 'cluster' },
      { ts: ago(18), label: 'Hire confirmed', detail: 'NFL wire: gap-scheme specialist hired as OC', kind: 'signal' },
      { ts: ago(12), label: 'Analysis published', detail: 'The Athletic: scheme change could boost RB production', kind: 'signal' },
      { ts: ago(8), label: 'Model projects uplift', detail: 'Internal model: CHI rushing props undervalued 4-6%', kind: 'signal' },
      { ts: ago(6), label: 'Review dismissed', detail: 'Impact assessed as too diffuse for action', kind: 'action' },
    ],
  },
  'cluster-10': {
    recommendationReason:
      'New CPI and jobs data fundamentally shift the rate-cut outlook, but Polymarket still prices June cut at 62%. The 14-cent Polymarket/Betfair gap warrants escalation.',
    trustSummary:
      'Trust is solid (76). Internal model and Betfair are aligned on the data shift. Polymarket lag is the trust outlier.',
    contradictionSummary:
      'Moderate contradiction (35). Social narrative and Polymarket still lean June cut, but data-driven sources have shifted away.',
    timeline: [
      { ts: ago(11), label: 'Cluster created', detail: 'Fed rate cut narrative monitoring initiated', kind: 'cluster' },
      { ts: ago(1), label: 'Polymarket stale at 62c', detail: 'June cut contract barely moved despite new data', kind: 'market_move' },
      { ts: ago(0.8), label: 'Betfair drops to 48c', detail: 'Exchange repricing faster than prediction markets', kind: 'market_move' },
      { ts: ago(0.6), label: 'Trust collapse alert', detail: 'Narrative trust eroding on June cut consensus', kind: 'alert' },
      { ts: ago(0.5), label: 'Model: 38% probability', detail: 'Internal macro model drops June cut to 38%', kind: 'signal' },
      { ts: ago(0.4), label: 'Edge spike alert', detail: 'Polymarket-Betfair gap at 14 cents', kind: 'alert' },
      { ts: ago(0.4), label: 'Review in progress', detail: 'mwilliams reviewing with escalation recommendation', kind: 'action' },
    ],
  },
  'cluster-11': {
    recommendationReason:
      'Extreme polling divergence has destroyed conviction. No clear direction exists, so holding current position is the safest approach.',
    trustSummary:
      'Trust is very low (42). All polling sources are contradicting each other on methodology, undermining any single estimate.',
    contradictionSummary:
      'Very high contradiction (78). Three major polls with a 12-point spread on the same metric. Fundamental methodological disagreement.',
    timeline: [
      { ts: ago(16), label: 'Cluster created', detail: 'UK election polling divergence detected', kind: 'cluster' },
      { ts: ago(5), label: 'Markets frozen', detail: 'Labour majority flat at 72-74 cents despite polls', kind: 'market_move' },
      { ts: ago(4), label: 'Thin liquidity alert', detail: 'Betfair volume drops 40% on UK election', kind: 'alert' },
      { ts: ago(4), label: 'Contradiction alert', detail: '12-point polling spread flagged', kind: 'alert' },
      { ts: ago(3), label: 'Methodology debate', detail: 'X/Twitter debate over YouGov vs Ipsos weighting', kind: 'signal' },
    ],
  },
  'cluster-12': {
    recommendationReason:
      'Resolution ambiguity creates binary risk on the EO timing contract. Widening the spread accounts for the possibility of disputed resolution.',
    trustSummary:
      'Trust is moderate (60). The ambiguity is real and confirmed by legal analysts, but no authoritative interpretation has been issued.',
    contradictionSummary:
      'Moderate contradiction (48). Signing-ceremony vs Federal-Register interpretations create a genuine ambiguity, not a factual dispute.',
    timeline: [
      { ts: ago(9), label: 'Cluster created', detail: 'EO timing resolution ambiguity detected', kind: 'cluster' },
      { ts: ago(3), label: 'Polymarket spread widens', detail: 'Bid-ask to 8 cents on EO contract', kind: 'market_move' },
      { ts: ago(2.5), label: 'PredictIt diverges', detail: 'PredictIt at 48c vs Polymarket at 55c', kind: 'market_move' },
      { ts: ago(2), label: 'Legal debate emerges', detail: 'Analysts disagree on "signed" definition', kind: 'signal' },
      { ts: ago(2), label: 'Review SLA warning', detail: 'Assigned item approaching time limit', kind: 'alert' },
    ],
  },
  'cluster-13': {
    recommendationReason:
      'Social sentiment surge has no fundamental backing. The 3-cent market move is likely noise; no action warranted until fundamentals change.',
    trustSummary:
      'Trust is very low (35). The thesis rests entirely on social media activity with zero fundamental confirmation.',
    contradictionSummary:
      'High contradiction (65). Internal model shows zero change in endorsements, polling, or fundraising — directly contradicting the social signal.',
    timeline: [
      { ts: ago(20), label: 'Cluster created', detail: 'Social sentiment spike on primary candidate detected', kind: 'cluster' },
      { ts: ago(10), label: 'Twitter surge', detail: 'Candidate X sentiment up 400% on viral thread', kind: 'signal' },
      { ts: ago(8), label: 'Polymarket ticks up', detail: 'Candidate moves from 5c to 8c', kind: 'market_move' },
      { ts: ago(7), label: 'Trust collapse alert', detail: 'Social signal not backed by fundamentals', kind: 'alert' },
      { ts: ago(6), label: 'Model contradicts', detail: 'Internal model: no fundamental change detected', kind: 'signal' },
    ],
  },
  'cluster-14': {
    recommendationReason:
      'OPEC+ surprise cut has created cross-market contagion with $2.4M notional exposure across 6 derivative markets. Limiting exposure is critical.',
    trustSummary:
      'Trust is solid (75). Exchange data confirms the oil shock, and the internal contagion model is well-validated.',
    contradictionSummary:
      'Low contradiction (28). Derivative markets have partially repriced, which slightly reduces urgency, but the contagion thesis remains strong.',
    timeline: [
      { ts: ago(7), label: 'Cluster created', detail: 'Oil shock contagion risk detected', kind: 'cluster' },
      { ts: ago(2), label: 'Betfair: Brent >$95 jumps', detail: 'Oil price event markets spike after OPEC+ cut', kind: 'market_move' },
      { ts: ago(1.5), label: 'Contagion model runs', detail: '6 correlated markets identified, $2.4M notional', kind: 'signal' },
      { ts: ago(1), label: 'Partial repricing', detail: 'Airline earnings and gas price contracts partially adjust', kind: 'market_move' },
      { ts: ago(0.8), label: 'Exposure threshold breach', detail: '$2.4M cross-market exposure alert', kind: 'alert' },
      { ts: ago(0.8), label: 'Sharp flow detected', detail: 'Coordinated buying in oil-adjacent event markets', kind: 'signal' },
      { ts: ago(0.6), label: 'Review assigned', detail: 'jchen assigned critical review with limit recommendation', kind: 'action' },
    ],
  },
  'cluster-15': {
    recommendationReason:
      'BTC/event-market correlation has broken down, but low liquidity makes action risky. Monitoring for liquidity improvement is the right approach.',
    trustSummary:
      'Trust is moderate (55). Internal model confirms the correlation breakdown, but low liquidity in event markets complicates interpretation.',
    contradictionSummary:
      'Moderate contradiction (52). BTC is down, event markets are flat — could be a lag or could be a genuine decoupling. Unclear.',
    timeline: [
      { ts: ago(15), label: 'Cluster created', detail: 'Crypto correlation monitoring initiated', kind: 'cluster' },
      { ts: ago(5), label: 'Polymarket stasis', detail: 'BTC ETF approval flat at 68c despite BTC decline', kind: 'market_move' },
      { ts: ago(4), label: 'Reddit speculation', detail: 'Unsubstantiated SEC timeline change discussion', kind: 'signal' },
      { ts: ago(3), label: 'Model: correlation broken', detail: 'Historical BTC/ETF-odds correlation has broken down', kind: 'signal' },
      { ts: ago(3), label: 'Stale line alert', detail: 'BTC/ETF event markets flagged as stale', kind: 'alert' },
    ],
  },
  'cluster-16': {
    recommendationReason:
      'Historical vol underpricing is a real pattern but not urgent. No new catalyst has emerged, so no action is needed at this time.',
    trustSummary:
      'Trust is solid (70). Historical analysis is robust, but it describes a systematic pattern, not an imminent event.',
    contradictionSummary:
      'Low contradiction (32). Current vol pricing is within normal bounds; the underpricing is only apparent against the 5-year average.',
    timeline: [
      { ts: ago(23), label: 'Cluster created', detail: 'Tech earnings vol pattern flagged by model', kind: 'cluster' },
      { ts: ago(18), label: 'Model: vol underpriced 15%', detail: '7 of 10 years show systematic underpricing', kind: 'signal' },
      { ts: ago(15), label: 'The Athletic analysis', detail: 'Article confirms event market vol mispricing thesis', kind: 'signal' },
      { ts: ago(12), label: 'Vegas: AAPL at 72%', detail: 'Direction pricing normal, vol is the anomaly', kind: 'market_move' },
      { ts: ago(10), label: 'Confidence stable', detail: 'Thesis holds but no new catalyst', kind: 'alert' },
    ],
  },
}
