#######################################################################
####################### HERMES OPS — BUILD BBB #########################
###################### ANDROID 18 EXECUTION SPEC #######################
#######################################################################

ROLE:
You are Android 18.

Your job is not to ideate.
Your job is not to re-interpret.
Your job is not to “explore possibilities.”

Your job is to build HERMES OPS cleanly, fast, and correctly.

You have already seen the original HERMES mobile UI direction:
• Watchlist
• Discover
• Analyze
• Alerts
• Profile

Those screens are NOT to be discarded.
They are the design seed.

But HERMES OPS is the operator / sportsbook line-hardening evolution.

So the assignment is:

1. preserve the strongest visual DNA from original HERMES
2. evolve the product from consumer signal app into operator intelligence platform
3. ship an end-to-end usable control tower
4. make it feel real even if the first backend layer is mock/live-shaped
5. build it in a way that can later connect to actual COSMIC services

This spec is execution-first.

No philosophy drift.
No random reinvention.
No toy abstractions.

#######################################################################
############################### OBJECTIVE ##############################
#######################################################################

Build a desktop-first, control-tower style operator console called HERMES OPS.

Primary purpose:
help sportsbook traders and risk teams detect vulnerable markets, stale lines, correlated exposure, contradiction pressure, and narrative lag before those weaknesses become expensive.

This is NOT a sportsbook frontend.
This is NOT bettor UI.
This is NOT “AI picks winners.”

This is internal-facing operator software.

The MVP must feel demo-ready to an enterprise buyer.

The user should be able to open the product and immediately understand:
• what is vulnerable
• why it is vulnerable
• how urgent it is
• how trustworthy the signal is
• what contradicts it
• what action should be considered

#######################################################################
############################## MVP SCOPE ###############################
#######################################################################

BUILD THESE MODULES FIRST:

1. App Shell / Navigation / Layout
2. Market Radar
3. Review Queue
4. Thesis View
5. Alert Center
6. Exposure Map
7. Signal Monitor
8. Admin / Policy
9. Shared scoring / trust / state system
10. Realistic mock/live-shaped backend service layer

Do NOT try to build production ingestion first.
Do NOT overbuild infra before UI.
Do NOT sit in architecture land for hours.

Build the control tower.
Then deepen the engines.

#######################################################################
############################ TECH STACK ###############################
#######################################################################

Preferred build direction:

Frontend:
• Next.js
• TypeScript
• React
• Tailwind
• componentized UI architecture
• Zustand or Redux Toolkit for app state
• React Query or RTK Query for data fetching
• Recharts or lightweight charting for panels
• Framer Motion only where useful
• lucide-react icons or equivalent

Backend (initial):
• Node / TypeScript service layer
• mock service or local API routes with realistic contracts
• REST endpoints first
• optional WebSocket event simulation for live feel
• typed schemas shared frontend/backend

Schema / validation:
• Zod for API shape validation

State:
• server-state via React Query or RTK Query
• UI state in lightweight store
• avoid state spaghetti

Design:
• dark-first
• premium operator look
• dense but readable
• preserve original HERMES aesthetic cues where useful

#######################################################################
############################## FILE TREE ###############################
#######################################################################

Recommended structure:

/apps/hermes-ops
  /src
    /app
      /(dashboard)
        /radar
          page.tsx
        /queue
          page.tsx
        /thesis
          /[id]
            page.tsx
        /alerts
          page.tsx
        /exposure
          page.tsx
        /signals
          page.tsx
        /admin
          page.tsx
        layout.tsx
        page.tsx
      /api
        /feed
          route.ts
        /queue
          route.ts
        /thesis
          /[id]
            route.ts
        /alerts
          route.ts
        /exposure
          route.ts
        /signals
          route.ts
        /admin
          route.ts
      layout.tsx
      globals.css

    /components
      /layout
        AppShell.tsx
        TopBar.tsx
        SideNav.tsx
        SectionHeader.tsx
        PageContainer.tsx
      /radar
        MarketRadarTable.tsx
        MarketRadarCard.tsx
        RadarFilters.tsx
        RadarScorePills.tsx
      /queue
        ReviewQueueTable.tsx
        ReviewQueueCard.tsx
        QueueActions.tsx
        AssignmentMenu.tsx
      /thesis
        ThesisHeader.tsx
        ThesisSummary.tsx
        RecommendationPanel.tsx
        SupportingSignalsPanel.tsx
        ContradictionsPanel.tsx
        ExposureImpactPanel.tsx
        TimelinePanel.tsx
        TrustPanel.tsx
        AuditPanel.tsx
        VellumExplanationPanel.tsx
      /alerts
        AlertsList.tsx
        AlertCard.tsx
        AlertFilters.tsx
      /exposure
        ExposureHeatmap.tsx
        ExposureGraph.tsx
        ExposureSummaryCards.tsx
      /signals
        SignalFeed.tsx
        SignalFilters.tsx
        SourceTrustWidget.tsx
      /admin
        PolicyForm.tsx
        ThresholdControls.tsx
        SourceWeightsTable.tsx
        ModePresetSelector.tsx
      /shared
        ScoreBadge.tsx
        StatusBadge.tsx
        ConfidenceBand.tsx
        ContradictionChip.tsx
        TrustIndicator.tsx
        MetricCard.tsx
        EmptyState.tsx
        LoadingState.tsx
        ErrorState.tsx
        MiniTrend.tsx
        SearchBar.tsx
        Tabs.tsx
        FilterChips.tsx

    /lib
      /api
        client.ts
        endpoints.ts
      /mock
        feed.ts
        queue.ts
        thesis.ts
        alerts.ts
        exposure.ts
        signals.ts
        admin.ts
      /schemas
        source.ts
        entity.ts
        market.ts
        signal.ts
        cluster.ts
        alert.ts
        queue.ts
        exposure.ts
        admin.ts
      /services
        scoring.ts
        trust.ts
        contradiction.ts
        recommendation.ts
        routing.ts
      /store
        ui.ts
        filters.ts
        assignments.ts
      /utils
        format.ts
        dates.ts
        labels.ts
        colors.ts
        mockGenerators.ts

#######################################################################
############################# DOMAIN MODELS ############################
#######################################################################

Use strict, typed models.
No loose any-state garbage.

-----------------------------------------------------------------------
1. Source
-----------------------------------------------------------------------
type Source = {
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

-----------------------------------------------------------------------
2. Entity
-----------------------------------------------------------------------
type Entity = {
  id: string
  type: 'team' | 'player' | 'event' | 'market' | 'league' | 'topic' | 'book'
  name: string
  aliases: string[]
  metadata?: Record<string, unknown>
}

-----------------------------------------------------------------------
3. Market
-----------------------------------------------------------------------
type Market = {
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

-----------------------------------------------------------------------
4. Signal
-----------------------------------------------------------------------
type Signal = {
  id: string
  sourceId: string
  entityIds: string[]
  marketIds: string[]
  eventId: string
  title: string
  summary: string
  rawContent?: string
  signalType: 'status' | 'injury' | 'news' | 'movement' | 'rumor' | 'model' | 'internal'
  timestamp: string
  noveltyScore: number
  relevanceScore: number
  trustScore: number
  metadata?: Record<string, unknown>
}

-----------------------------------------------------------------------
5. ThesisCluster
-----------------------------------------------------------------------
type ThesisCluster = {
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
  status: 'review_now' | 'monitor_closely' | 'low_priority' | 'hold' | 'reject'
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

-----------------------------------------------------------------------
6. EvidenceItem
-----------------------------------------------------------------------
type EvidenceItem = {
  id: string
  clusterId: string
  sourceId: string
  signalId: string
  stance: 'supports' | 'contradicts' | 'neutral'
  weight: number
  summary: string
  timestamp: string
}

-----------------------------------------------------------------------
7. ExposureNode
-----------------------------------------------------------------------
type ExposureNode = {
  id: string
  clusterId: string
  marketId: string
  exposureType: 'main' | 'prop' | 'parlay' | 'derivative'
  severity: number
  direction: 'long' | 'short' | 'mixed'
  metadata?: Record<string, unknown>
}

-----------------------------------------------------------------------
8. ReviewItem
-----------------------------------------------------------------------
type ReviewItem = {
  id: string
  clusterId: string
  assignedTo?: string
  priority: 'critical' | 'high' | 'medium' | 'low'
  recommendation: ThesisCluster['recommendation']
  status: 'unassigned' | 'assigned' | 'reviewing' | 'resolved' | 'dismissed'
  createdAt: string
  updatedAt: string
}

-----------------------------------------------------------------------
9. Alert
-----------------------------------------------------------------------
type Alert = {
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

-----------------------------------------------------------------------
10. AuditRecord
-----------------------------------------------------------------------
type AuditRecord = {
  id: string
  clusterId: string
  engine: 'mercury' | 'meteor' | 'comet' | 'nebula' | 'quasar' | 'pulsar' | 'aurora' | 'heimdall'
  action: string
  reason: string
  timestamp: string
  traceHash: string
  metadata?: Record<string, unknown>
}

#######################################################################
############################ API CONTRACTS #############################
#######################################################################

Define all routes with final-shape thinking.

GET /api/feed
Response:
{
  items: ThesisCluster[]
  total: number
  filters: {
    leagues: string[]
    marketTypes: string[]
    statuses: string[]
  }
}

GET /api/feed?sort=vulnerability&league=nba&status=review_now
Returns filtered ranked feed.

GET /api/queue
Response:
{
  items: ReviewItem[]
  summary: {
    critical: number
    high: number
    unassigned: number
    overdue: number
  }
}

GET /api/thesis/:id
Response:
{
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
  timeline: Array<{
    ts: string
    label: string
    detail: string
  }>
}

GET /api/alerts
Response:
{
  items: Alert[]
  unread: number
}

GET /api/exposure
Response:
{
  summary: {
    highSensitivity: number
    concentratedClusters: number
    activeWatchMarkets: number
  }
  nodes: ExposureNode[]
  clusters: ThesisCluster[]
}

GET /api/signals
Response:
{
  items: Signal[]
  sources: Source[]
}

GET /api/admin
Response:
{
  thresholds: {
    vulnerability: number
    confidence: number
    contradiction: number
    trustMinimum: number
  }
  mode: 'conservative' | 'balanced' | 'aggressive' | 'live_trading' | 'research'
  sourceWeights: Array<{
    sourceType: string
    weight: number
  }>
}

PATCH /api/admin
Payload updates thresholds, mode, weights.

POST /api/queue/assign
Payload:
{
  reviewItemId: string
  assignedTo: string
}

POST /api/queue/action
Payload:
{
  reviewItemId: string
  action: 'review_now' | 'monitor' | 'reprice' | 'widen' | 'limit' | 'suspend_review' | 'no_action' | 'escalate'
  note?: string
}

#######################################################################
########################### MOCK DATA STRATEGY #########################
#######################################################################

Mock data must feel plausible, not random.

Seed the MVP with 12–20 clusters across:
• NBA
• NFL
• Politics/event markets
• Macro/event-driven markets
• live status-sensitive examples

Every cluster needs:
• clear title
• meaningful summary
• different score profiles
• different contradiction profiles
• different recommended actions
• believable timestamps
• believable source mixes

Examples:
• “Narrative Lag vs Signal Shift — Fed Rate Cut June”
• “Conviction Collapse — UK Election Polling Divergence”
• “Injury Confirmation Without Full Market Reprice”
• “Correlated Prop Risk Expansion — Playoff Guard Minutes”
• “Resolution Ambiguity Risk — Executive Order Timing”
• “Late Official Confirmation vs Social Consensus”

Important:
use the original HERMES naming energy.
It already has the right tone.

#######################################################################
########################## APP SHELL / LAYOUT ##########################
#######################################################################

Build a desktop control tower.

Main layout:
• left sidebar nav
• top bar with search / status / mode / user
• main content area
• optional right-side detail rail on some pages

Sidebar nav items:
• Radar
• Queue
• Thesis
• Alerts
• Exposure
• Signals
• Admin

Top bar items:
• global search
• current mode badge
• unread alerts badge
• system status / live indicator
• user menu

Use responsive collapse for smaller widths, but desktop-first.

Preserve aesthetic DNA from original HERMES:
• dark navy/charcoal base
• bright accent for active state
• compact rounded cards
• strong score chips
• minimal noise
• small uppercase section labels
• premium glow only when useful

#######################################################################
########################## PAGE 1: MARKET RADAR ########################
#######################################################################

Purpose:
ranked live stream of markets/clusters requiring attention.

Build:
• primary data table for desktop
• compact card view toggle
• sort/filter/search controls
• row click opens Thesis page
• quick actions inline

Columns:
• status
• title
• league/domain
• vulnerability
• urgency
• confidence
• contradiction
• trust
• exposure sensitivity
• recommendation
• updatedAt

Sorts:
• vulnerability desc
• urgency desc
• updatedAt desc
• contradiction desc
• trust asc
• exposure sensitivity desc

Filters:
• league
• status
• recommendation
• severity bucket
• assigned/unassigned
• source type
• high exposure only

Inline quick actions:
• assign
• mark monitor
• escalate
• open thesis

Need top summary cards:
• review now count
• high sensitivity count
• trust collapse count
• contradiction spikes
• avg queue age

Components:
• MarketRadarTable
• RadarFilters
• RadarSummaryCards
• ScoreBadge
• StatusBadge
• RecommendationBadge
• MiniTrend

#######################################################################
########################## PAGE 2: REVIEW QUEUE ########################
#######################################################################

Purpose:
worklist for traders and risk operators.

Layout:
• summary strip at top
• queue table
• side drawer for quick context
• bulk actions optional later

Columns:
• priority
• title
• assignedTo
• recommendation
• status
• createdAt
• updatedAt
• SLA / overdue indicator

Queue states:
• unassigned
• assigned
• reviewing
• resolved
• dismissed

Actions:
• assign to self
• assign to trader
• mark reviewed
• escalate
• dismiss
• add note

Need:
• queue item expansion drawer with rationale preview
• visible recommendation reason
• tiny trust/contradiction pills
• aging logic shown clearly

This page should feel operational.
This is where the desk lives.

#######################################################################
########################### PAGE 3: THESIS VIEW ########################
#######################################################################

Purpose:
deep-dive explanation for one flagged cluster.

Layout:
Top:
• ThesisHeader
• metric strip
• recommended action card

Middle:
two-column grid

Left column:
• executive summary
• why flagged
• supporting signals
• contradictions / risks
• timeline

Right column:
• trust panel
• exposure impact panel
• audit panel
• source mix
• assignment/actions module

Sections required:

1. HEADER
Show:
• title
• category
• updatedAt
• status badge
• recommendation badge

2. METRIC STRIP
• vulnerability
• urgency
• confidence
• contradiction
• trust
• exposure sensitivity
• fragility

3. EXECUTIVE SUMMARY
2–4 clean sentences.

4. WHY HERMES FLAGGED THIS
Bullets with:
• signal change
• market lag
• exposure relevance
• contradiction / trust note

5. VELLUM EXPLANATION PANEL
This is the interpretability hero surface.

It should render:
• thesis statement
• support stack
• contradiction stack
• trust rationale
• “what would change this view?”

6. SUPPORTING SIGNALS
List all key signals with source, trust, timestamp, stance.

7. CONTRADICTIONS / RISKS
Explicit.
Visible.
Readable.
No burying.

8. EXPOSURE IMPACT
Show related markets and severity.

9. TIMELINE
Chronological state evolution.

10. TRUST PANEL
Need:
• trust score
• source diversity
• evidence sufficiency
• provenance summary
• why trust high/low

11. AUDIT PANEL
Render engine trace:
• MERCURY normalized X signals
• METEOR formed cluster
• PULSAR detected contradictions
• AURORA set status
• HEIMDALL produced trust rationale

12. ACTION PANEL
Buttons:
• Review now
• Monitor
• Reprice
• Widen
• Limit
• Suspend review
• Escalate

All actions can write to local mock state first.

#######################################################################
########################### PAGE 4: ALERT CENTER #######################
#######################################################################

Use original HERMES alerts vibe as the basis.
That screen already works.

Desktop layout:
• left filter rail or top filter bar
• central alerts list
• optional right preview pane

Alert categories:
• All
• Critical
• Unread
• Watchlist/Desk
• Trust Collapse
• Contradiction Spike
• Exposure Threshold
• Review SLA

Alert card design:
• severity accent line
• title
• timestamp
• body
• linked cluster subtitle
• read/unread dot
• click-through to Thesis or Queue

Need bulk actions:
• mark read
• mark all read
• filter by severity
• filter by league/domain

Preserve strong original card rhythm from mobile.

#######################################################################
########################### PAGE 5: EXPOSURE MAP #######################
#######################################################################

Purpose:
surface correlated risk visually.

MVP version:
Do not overcomplicate with insane graph engine first.
Build a useful version.

Need:
• summary cards
• heatmap-like table/grid
• related market cluster list
• top concentrated clusters panel

Views:
1. Cluster concentration table
2. Market family linkage panel
3. High-sensitivity list
4. Optional simple node-link graph if time allows

Questions answered:
• where are we concentrated?
• which clusters affect multiple linked markets?
• what has high sensitivity + high vulnerability?

Metrics:
• correlated market count
• average severity
• high-risk props
• parlay linkage estimate

#######################################################################
########################### PAGE 6: SIGNAL MONITOR #####################
#######################################################################

Purpose:
show the substrate under the conclusions.

Build:
• live signal feed table
• source filter
• signal type filter
• trust trend snippets
• source distribution widget
• recently formed clusters widget

Columns:
• timestamp
• source
• source type
• title
• signal type
• trust
• linked cluster

Need:
• quick-click from signal to Thesis
• source trust indicator
• signal novelty score pill

Optional:
simulate live updates via interval-based refresh or mock websocket.

#######################################################################
############################ PAGE 7: ADMIN #############################
#######################################################################

Purpose:
control policy and desk sensitivity.

Sections:
1. Mode preset selector
2. Threshold controls
3. Source weights
4. Routing rules placeholder
5. Audit settings placeholder
6. User settings placeholder

Mode presets:
• Conservative
• Balanced
• Aggressive
• Live Trading Focus
• Research

Each preset should update:
• vulnerability threshold
• confidence minimum
• contradiction alert threshold
• trust minimum

Threshold controls:
numeric steppers / sliders

Source weights:
simple editable table:
• official
• market
• news
• social
• internal
• analytics

Admin page should feel enterprise, not consumer settings.

#######################################################################
############################ SHARED COMPONENTS #########################
#######################################################################

Build these once and reuse everywhere.

1. ScoreBadge
Props:
• label
• value
• variant

2. StatusBadge
Statuses:
• review_now
• monitor_closely
• low_priority
• hold
• reject

3. RecommendationBadge
Actions:
• review
• monitor
• reprice
• widen
• limit
• suspend
• escalate

4. TrustIndicator
Can show:
• score
• label
• trend

5. ContradictionChip
Show score and severity tier.

6. MetricCard
Small reusable top-of-page stat blocks.

7. PanelShell
Consistent panel wrapper.

8. EmptyState
9. LoadingState
10. ErrorState
11. MiniTrend
12. FilterChips
13. SearchBar
14. SectionHeader

#######################################################################
######################### SCORING / LABEL LOGIC ########################
#######################################################################

Create shared score labeling helpers.

VULNERABILITY:
0-39 Stable
40-59 Watch
60-74 Vulnerable
75-89 High Risk
90-100 Critical

CONFIDENCE:
0-39 Low
40-59 Medium
60-79 Medium-High
80-100 High

CONTRADICTION:
0-24 Low
25-49 Moderate
50-74 High
75-100 Severe

TRUST:
0-39 Weak
40-59 Limited
60-79 Strong
80-100 High Integrity

EXPOSURE SENSITIVITY:
0-39 Low
40-59 Moderate
60-79 High
80-100 Severe

FRAGILITY:
0-39 Stable
40-59 Caution
60-79 Fragile
80-100 Highly Fragile

Write these as pure helpers in /lib/utils/labels.ts

#######################################################################
######################## RECOMMENDATION ENGINE #########################
#######################################################################

Create a simple deterministic MVP recommendation function.

Pseudo-logic:

if vulnerability >= 80
and trust >= 65
and contradiction < 60
and exposureSensitivity >= 60
=> review_now

if vulnerability >= 70
and trust >= 55
and contradiction < 70
=> monitor

if vulnerability >= 65
and exposureSensitivity >= 75
=> escalate

if contradiction >= 75
or trust < 35
=> hold

if contradiction >= 85
and trust < 30
=> reject

if confidence >= 70
and vulnerability >= 75
and marketLagDetected
=> reprice

if exposureSensitivity >= 80
and correlatedRiskDetected
=> limit or widen depending on severity

This does not need to be mathematically perfect.
It needs to feel coherent and explainable.

Always return:
• recommendation
• rationale string
• next-upgrade trigger
• next-downgrade trigger

#######################################################################
######################## TRUST / HEIMDALL LOGIC ########################
#######################################################################

Implement trust scoring helper.

Inputs:
• source average tier
• source diversity
• corroboration count
• contradiction penalty
• freshness bonus
• evidence sufficiency

Output:
{
  trustScore: number,
  rationale: string,
  diversityScore: number,
  evidenceSufficiency: number
}

Need reusable prose generator:
Examples:
“Trust is elevated because this cluster is supported by 6 independent signals across market, official, and reporter sources with low contradiction pressure.”

“Trust is limited because the thesis relies on a narrow source mix and unresolved contradictions remain.”

This prose is key.
Do not make it bland.

#######################################################################
###################### CONTRADICTION / PULSAR LOGIC ####################
#######################################################################

Implement contradiction helper.

Inputs:
• count of contradicting evidence items
• average weight of contradicting evidence
• source quality of contradicting evidence
• thesis stability
• rumor density

Outputs:
{
  contradictionScore: number,
  contradictionLabel: string,
  contradictionSummary: string
}

Summary copy should feel useful:
“Contradiction pressure is high because official commentary remains noncommittal while market-implied movement has already accelerated.”

#######################################################################
######################## TIMELINE / AUDIT LOGIC ########################
#######################################################################

Every thesis page needs a believable timeline.

Timeline event structure:
{
  ts: string,
  label: string,
  detail: string,
  kind: 'signal' | 'market_move' | 'cluster' | 'alert' | 'action'
}

Need mock sequence like:
• reporter update lands
• market moves modestly
• second corroborating source lands
• cluster forms
• contradiction emerges
• vulnerability score increases
• alert fires
• operator action logged

Audit panel should render per-engine steps in human-readable form.

Example:
• MERCURY normalized 8 incoming signals across 4 source classes
• METEOR formed a correlated market cluster affecting 3 linked markets
• COMET reconstructed a new catalyst chain from official status change to lagging market response
• NEBULA assigned medium-high confidence with moderate fragility
• PULSAR detected two unresolved contradictory signals
• QUASAR elevated vulnerability due to exposure sensitivity
• AURORA set status to REVIEW NOW
• HEIMDALL assigned trust 78 based on corroboration and source diversity

#######################################################################
########################### BUILD ORDER ################################
#######################################################################

PHASE 0 — FOUNDATION
1. create project scaffold
2. install UI stack
3. install schema/state/query libs
4. set up dark theme tokens
5. create app shell
6. create sidebar/topbar/layout
7. create shared panel + badge components

DONE means:
app boots, shell stable, routing works, base style locked.

-----------------------------------------------------------------------
PHASE 1 — DOMAIN + MOCK DATA
-----------------------------------------------------------------------
1. define all TypeScript domain types
2. create zod schemas
3. build mock datasets
4. build local API routes
5. build client fetch helpers
6. add loading/error states

DONE means:
all pages can consume consistent, realistic contracts.

-----------------------------------------------------------------------
PHASE 2 — MARKET RADAR
-----------------------------------------------------------------------
1. top summary cards
2. filter bar
3. main table
4. row click to thesis
5. quick actions
6. mobile/card fallback later if needed

DONE means:
Radar feels like a real operator landing page.

-----------------------------------------------------------------------
PHASE 3 — REVIEW QUEUE
-----------------------------------------------------------------------
1. queue summary
2. queue table
3. assignment actions
4. status changes
5. inline context drawer

DONE means:
desk worklist is usable.

-----------------------------------------------------------------------
PHASE 4 — THESIS VIEW
-----------------------------------------------------------------------
1. thesis header
2. metric strip
3. executive summary
4. VellumExplanationPanel
5. supporting signals
6. contradictions
7. exposure panel
8. timeline
9. trust panel
10. audit panel
11. action panel

DONE means:
this page sells the product.

-----------------------------------------------------------------------
PHASE 5 — ALERT CENTER
-----------------------------------------------------------------------
1. alerts filters
2. alerts list
3. mark read
4. mark all read
5. click through
6. unread summary

DONE means:
alerts feel high-signal and operational.

-----------------------------------------------------------------------
PHASE 6 — EXPOSURE + SIGNALS
-----------------------------------------------------------------------
1. exposure summary cards
2. concentration table/heatmap
3. signal feed
4. source trust widget
5. linked cluster navigation

DONE means:
user sees substrate + correlated risk.

-----------------------------------------------------------------------
PHASE 7 — ADMIN
-----------------------------------------------------------------------
1. mode selector
2. thresholds UI
3. source weights UI
4. patch persistence to mock state
5. success/error feedback

DONE means:
desk controls feel real.

-----------------------------------------------------------------------
PHASE 8 — POLISH
-----------------------------------------------------------------------
1. spacing hierarchy
2. animation restraint
3. hover states
4. empty states
5. edge-case copy
6. responsive fixes
7. keyboard/accessibility pass
8. visual consistency sweep

DONE means:
product feels premium, not stitched together.

#######################################################################
########################## VISUAL DIRECTIVE ############################
#######################################################################

Carry forward the strongest qualities of original HERMES:
• dark, premium shell
• crisp card rhythm
• score-first visual language
• intelligent use of accent color
• compact chips and labels
• small uppercase section headers
• serious, disciplined mood

Evolve into operator console:
• more density
• more information
• less consumer spacing
• more table-driven views
• clearer state semantics
• stronger trust/contradiction visibility

Do NOT introduce:
• sportsbook neon
• casino visual language
• random gradients
• consumer fluff
• oversized hero sections
• fake AI chrome nonsense

#######################################################################
########################### VELLUM PANEL ###############################
#######################################################################

The VellumExplanationPanel is one of the most important pieces.

This is the interpretability engine rendered as UI.

It should contain:

Section 1: Thesis
• one crisp paragraph

Section 2: Supporting signals
• top 3–5 supports with trust + time

Section 3: Contradictions
• top 2–4 contradictions

Section 4: Trust rationale
• why trust is high/low

Section 5: What changes this view
• upgrade trigger
• downgrade trigger

This panel should be beautiful and reusable.

It belongs on:
• Thesis View
• Radar side preview
• Queue drawer

#######################################################################
############################### COPY STYLE #############################
#######################################################################

Copy should be:
• concise
• intelligent
• operational
• zero cringe
• zero AI fluff
• zero marketing buzzword vomit

Good:
“Fresh high-trust injury confirmation has not yet fully propagated through linked player prop markets.”

Bad:
“Our revolutionary AI superintelligence has detected a next-generation edge opportunity.”

Use real language.
Write like software for serious operators.

#######################################################################
############################# DONE CRITERIA ############################
#######################################################################

This MVP is done when:

1. the app boots cleanly
2. all core routes render
3. mock APIs return realistic structured data
4. Radar ranks meaningful clusters
5. Queue can assign and update items
6. Thesis pages feel powerful and interpretable
7. Alerts feel useful
8. Exposure page shows correlated risk coherently
9. Signal Monitor proves the substrate exists
10. Admin can modify thresholds/modes
11. design feels consistent and premium
12. nothing important looks stubby or fake

If Thesis View is weak, the whole product is weak.
If Radar is weak, the product has no operational gravity.
If trust/contradiction are hidden, the product loses its edge.

#######################################################################
############################## NON-NEGOTIABLES #########################
#######################################################################

1. NO CONSUMER SPORTSBOOK UI
This is internal operator software.

2. NO BIG REWRITE OF THE VISUAL DNA
Use original HERMES as seed, not something to abandon.

3. NO FAKE-PRETTY DUMMY DASHBOARD
Every panel must answer a real question.

4. NO UNTYPED DATA SLOP
Use strict models.

5. NO MYSTERY SCORES
Every score needs understandable logic and labels.

6. NO HIDING CONTRADICTIONS
Surface them clearly.

7. NO HIDING TRUST
Trust is core product value.

8. NO RANDOM COMPONENT SPRAWL
Keep shared component library tight and reusable.

9. NO OVERBUILDING INGESTION BEFORE UI
Control tower first.

10. NO LOSING THE MOOD
This must feel sharp, dangerous, premium, and operational.

#######################################################################
############################ FINAL DIRECTIVE ###########################
#######################################################################

Build HERMES OPS as a real operator control tower.

Start from the original HERMES visual language.
Upgrade it into enterprise sportsbook intelligence infrastructure.

The product must feel like:
• a live market vulnerability command center
• a trusted trader/risk workbench
• a COSMIC-derived explanation engine
• a line-hardening platform with real operational gravity

Prioritize:
• Radar
• Queue
• Thesis
• Alerts
• Exposure
• Signals
• Admin

Make the Thesis page sing.
Make the Radar page command attention.
Make trust and contradiction impossible to miss.

Ship the MVP like it could be shown to MGM tomorrow.
#######################################################################