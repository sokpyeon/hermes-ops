import { mockReviewItems, mockClusters } from '@/lib/mock/data'

export async function GET() {
  const clusterMap = Object.fromEntries(mockClusters.map((c) => [c.id, c.title]))
  const items = [...mockReviewItems].map((item) => ({
    ...item,
    clusterTitle: clusterMap[item.clusterId] ?? item.clusterId,
  })).sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  )

  const critical = items.filter((r) => r.priority === 'critical').length
  const high = items.filter((r) => r.priority === 'high').length
  const unassigned = items.filter((r) => r.status === 'unassigned').length
  const overdue = items.filter((r) => {
    const age = Date.now() - new Date(r.createdAt).getTime()
    const fourHours = 4 * 60 * 60 * 1000
    return (
      (r.status === 'unassigned' || r.status === 'assigned') &&
      age > fourHours
    )
  }).length

  return Response.json({
    items,
    summary: { critical, high, unassigned, overdue },
  })
}
