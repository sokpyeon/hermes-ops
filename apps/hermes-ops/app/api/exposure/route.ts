import { mockExposure, mockClusters } from '@/lib/mock/data'

export async function GET() {
  const nodes = mockExposure
  const clusters = mockClusters

  const highSensitivity = nodes.filter((n) => n.severity >= 75).length
  const concentratedClusters = [
    ...new Set(
      nodes.filter((n) => n.severity >= 70).map((n) => n.clusterId),
    ),
  ].length
  const activeWatchMarkets = [
    ...new Set(nodes.map((n) => n.marketId)),
  ].length

  return Response.json({
    summary: {
      highSensitivity,
      concentratedClusters,
      activeWatchMarkets,
    },
    nodes,
    clusters,
  })
}
