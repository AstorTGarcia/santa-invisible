import type { Metadata } from 'next'
import { RoomView } from '@/components/room/room-view'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = {
  title: 'Sala de Santa Invisible',
  robots: { index: false },
}

export default async function RoomPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-5 pt-4 pb-20 md:pt-10">
        <RoomView code={code.toUpperCase()} />
      </main>
    </div>
  )
}
