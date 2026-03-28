import { mockSignals, mockSources } from '@/lib/mock/data'

export async function GET() {
  const items = [...mockSignals].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  )

  return Response.json({ items, sources: mockSources })
}
