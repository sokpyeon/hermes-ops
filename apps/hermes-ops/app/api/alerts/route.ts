import { mockAlerts } from '@/lib/mock/data'

export async function GET() {
  const items = [...mockAlerts].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )
  const unread = items.filter((a) => !a.isRead).length

  return Response.json({ items, unread })
}
