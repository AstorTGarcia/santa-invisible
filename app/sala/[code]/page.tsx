import type { Metadata } from 'next'
import { RoomView } from '@/components/room/room-view'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = {
  title: 'Sala de Santa Invisible',
  robots: { index: false },
}

export default async function RoomPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-6 pb-20 md:pt-8">
        <RoomView code={code.toUpperCase()} />
      </main>
      <SiteFooter />
    </div>
  )
}
