'use client'

import Link from 'next/link'
import useSWR from 'swr'
import { ChevronRight, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ParticipantForm } from '@/components/participant-form'
import { SteamPanel } from '@/components/steam-panel'
import { fetcher, request } from '@/lib/api-client'
import type { RoomState } from '@/lib/types'
import { AssignmentTag } from './assignment-tag'
import { LobbyPanel } from './lobby-panel'
import { ParticipantList } from './participant-list'
import { ShareCode } from './share-code'

export function RoomView({ code }: { code: string }) {
  const key = `/api/rooms/${code}`
  const { data, error, isLoading, mutate } = useSWR<RoomState>(key, fetcher, {
    refreshInterval: (latest) => (latest?.status === 'started' ? 15000 : 3000),
  })

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 py-20 text-mist" role="status">
        <Loader2 className="size-5 animate-spin" aria-hidden="true" />
        Cargando sala…
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="flex max-w-md flex-col items-start gap-4 py-16">
        <p className="text-xs font-bold tracking-[0.14em] text-citrus uppercase">Sala no encontrada</p>
        <h1 className="font-display text-4xl leading-none font-bold text-heading uppercase">
          No encontramos la sala {code}
        </h1>
        <p className="leading-relaxed text-mist">
          Revisa el código o pide al anfitrión que te vuelva a pasar el enlace.
        </p>
        <Button render={<Link href="/" />} nativeButton={false}>
          Volver al inicio
        </Button>
      </div>
    )
  }

  const started = data.status === 'started'

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      <nav
        aria-label="Migas de pan"
        className="flex flex-wrap items-center gap-1.5 text-xs font-semibold tracking-wide text-mist uppercase"
      >
        <Link href="/" className="text-steam hover:text-azure">
          Inicio
        </Link>
        <ChevronRight className="size-3.5" aria-hidden="true" />
        <span>Santa Invisible</span>
        <ChevronRight className="size-3.5" aria-hidden="true" />
        <span className="text-foreground">Sala {data.code}</span>
      </nav>

      <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <p className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-citrus uppercase">
              <span className="inline-block size-2 rounded-full bg-citrus" aria-hidden="true" />
              {started ? 'Sorteo realizado' : 'Sala abierta'}
            </p>
            <h1 className="font-display text-4xl leading-[0.95] font-bold text-heading uppercase text-balance md:text-5xl">
              {data.me ? `Hola, ${data.me.name}` : 'Te han invitado a un Santa invisible'}
            </h1>
            {!started && <ShareCode code={data.code} />}
          </div>

          {data.me && started && data.assignment && (
            <AssignmentTag assignment={data.assignment} budget={data.budget} />
          )}

          {data.me && !started && <LobbyPanel state={data} onChange={() => mutate()} />}

          {!data.me && !started && (
            <SteamPanel title="Únete a la sala">
              <p className="text-sm leading-relaxed text-mist">
                Añade tu nombre, tu wishlist de Steam y tus gustos. El anfitrión verá tu ficha antes
                de sortear.
              </p>
              <ParticipantForm
                submitLabel="Entrar a la sala"
                onSubmit={async (values) => {
                  await request(`${key}/join`, { method: 'POST', body: JSON.stringify(values) })
                  await mutate()
                }}
              />
            </SteamPanel>
          )}

          {!data.me && started && (
            <div className="steam-panel rounded-sm p-5 md:p-6">
              <p className="leading-relaxed text-mist">
                El sorteo de esta sala ya se ha hecho, así que no es posible unirse. Si deberías
                estar dentro, entra desde el mismo navegador con el que te uniste.
              </p>
            </div>
          )}
        </div>

        <ParticipantList state={data} onChange={() => mutate()} />
      </div>
    </div>
  )
}
