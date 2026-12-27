'use client'

import { ExternalLink, X } from 'lucide-react'
import { CategoryChips } from '@/components/category-chips'
import { SteamPanel } from '@/components/steam-panel'
import { Button } from '@/components/ui/button'
import { request } from '@/lib/api-client'
import type { RoomState } from '@/lib/types'

export function ParticipantList({ state, onChange }: { state: RoomState; onChange: () => void }) {
  const canRemove = state.me?.isCreator && state.status === 'open'

  async function remove(id: string, name: string) {
    if (!window.confirm(`¿Quitar a ${name} de la sala?`)) return
    try {
      await request(`/api/rooms/${state.code}/participants/${id}`, { method: 'DELETE' })
    } finally {
      onChange()
    }
  }

  return (
    <SteamPanel
      title="Participantes"
      meta={`${state.participants.length} / ${state.maxParticipants}`}
      bodyClassName="gap-0 p-0 md:p-0"
    >
      <ul className="divide-y divide-border/60">
        {state.participants.map((p) => {
          const isMe = p.id === state.me?.id
          return (
            <li key={p.id} className="flex items-start gap-3 px-5 py-3.5">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-sm border border-azure/30 bg-linear-to-br from-steel to-abyss font-display text-lg font-bold text-azure"
              >
                {p.name.charAt(0).toUpperCase()}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="truncate text-sm font-semibold text-heading">{p.name}</span>
                  {p.isCreator && (
                    <span className="rounded-sm bg-citrus px-1.5 py-0.5 text-[10px] leading-none font-bold tracking-wide text-citrus-foreground uppercase">
                      Anfitrión
                    </span>
                  )}
                  {isMe && (
                    <span className="rounded-sm bg-steam/20 px-1.5 py-0.5 text-[10px] leading-none font-bold tracking-wide text-azure uppercase">
                      Tú
                    </span>
                  )}
                </span>
                <a
                  href={p.wishlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1 text-sm text-steam hover:text-azure"
                >
                  Ver wishlist
                  <ExternalLink className="size-3" aria-hidden="true" />
                  <span className="sr-only">de {p.name} en Steam (se abre en una pestaña nueva)</span>
                </a>
                {p.categories?.length > 0 && (
                  <CategoryChips ids={p.categories} className="mt-1" />
                )}
              </div>
              {canRemove && !p.isCreator && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => remove(p.id, p.name)}
                  aria-label={`Quitar a ${p.name}`}
                  className="-mr-2 shrink-0"
                >
                  <X className="size-4" aria-hidden="true" />
                </Button>
              )}
            </li>
          )
        })}
      </ul>
    </SteamPanel>
  )
}
