import { requireLive } from '@/lib/live-guard'

export default async function Layout({ children }: { children: React.ReactNode }) {
  await requireLive('experiences')
  return children
}
