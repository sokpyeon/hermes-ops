import { NextRequest } from 'next/server'
import { mockClusters } from '@/lib/mock/data'

export async function GET(request: NextRequest) {
  const url = request.nextUrl
  const sort = url.searchParams.get('sort') // 'vulnerability' | 'urgency' | 'confidence' | 'updated'
  const league = url.searchParams.get('league') // 'NBA' | 'NFL' | 'Politics' | 'Macro'
  const status = url.searchParams.get('status') // cluster status
  const recommendation = url.searchParams.get('recommendation')

  let items = [...mockClusters]

  if (league) {
    items = items.filter((c) => c.category === league)
  }
  if (status) {
    items = items.filter((c) => c.status === status)
  }
  if (recommendation) {
    items = items.filter((c) => c.recommendation === recommendation)
  }

  switch (sort) {
    case 'vulnerability':
      items.sort((a, b) => b.vulnerabilityScore - a.vulnerabilityScore)
      break
    case 'urgency':
      items.sort((a, b) => b.urgencyScore - a.urgencyScore)
      break
    case 'confidence':
      items.sort((a, b) => b.confidenceScore - a.confidenceScore)
      break
    case 'updated':
      items.sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
      )
      break
    default:
      // Default: sort by vulnerability descending
      items.sort((a, b) => b.vulnerabilityScore - a.vulnerabilityScore)
  }

  const leagues = [...new Set(mockClusters.map((c) => c.category))]
  const marketTypes = ['spread', 'total', 'moneyline', 'player_prop', 'binary', 'series', 'alt_total', 'team_total']
  const statuses = [...new Set(mockClusters.map((c) => c.status))]

  return Response.json({
    items,
    total: items.length,
    filters: {
      leagues,
      marketTypes,
      statuses,
    },
  })
}
