'use client'

import Link from 'next/link'
import useSWR from 'swr'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ParticipantForm } from '@/components/participant-form'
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
      <div className="flex items-center gap-2 py-20 text-muted-foreground" role="status">
        <Loader2 className="size-5 animate-spin" aria-hidden="true" />
        Cargando sala…
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="flex max-w-md flex-col items-start gap-4 py-16">
        <h1 className="font-serif text-3xl font-bold">No encontramos la sala {code}</h1>
        <p className="leading-relaxed text-muted-foreground">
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
    <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:gap-14">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
            {started ? 'Sorteo realizado' : 'Sala abierta'}
          </p>
          <h1 className="font-serif text-4xl leading-tight font-bold text-balance md:text-5xl">
            {data.me ? `Hola, ${data.me.name}` : 'Te han invitado a un Santa invisible'}
          </h1>
          {!started && <ShareCode code={data.code} />}
        </div>

        {data.me && started && data.assignment && (
          <AssignmentTag assignment={data.assignment} budget={data.budget} />
        )}

        {data.me && !started && <LobbyPanel state={data} onChange={() => mutate()} />}

        {!data.me && !started && (
          <section aria-labelledby="join-title" className="flex flex-col gap-6 rounded-2xl border bg-card p-6 shadow-sm md:p-8">
            <h2 id="join-title" className="font-serif text-2xl font-bold">
              Únete a la sala
            </h2>
            <ParticipantForm
              submitLabel="Entrar a la sala"
              onSubmit={async (values) => {
                await request(`${key}/join`, { method: 'POST', body: JSON.stringify(values) })
                await mutate()
              }}
            />
          </section>
        )}

        {!data.me && started && (
          <p className="rounded-2xl border bg-card p-6 leading-relaxed text-muted-foreground">
            El sorteo de esta sala ya se ha hecho, así que no es posible unirse. Si deberías estar
            dentro, entra desde el mismo navegador con el que te uniste.
          </p>
        )}
      </div>

      <ParticipantList state={data} onChange={() => mutate()} />
    </div>
  )
}
