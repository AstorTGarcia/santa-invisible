'use client'

import { ExternalLink, X } from 'lucide-react'
import { CategoryChips } from '@/components/category-chips'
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
    <section aria-labelledby="participants-title" className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="participants-title" className="font-serif text-xl font-bold">
          Participantes
        </h2>
        <span className="text-sm text-muted-foreground">
          {state.participants.length} / {state.maxParticipants}
        </span>
      </div>
      <ul className="flex flex-col divide-y rounded-2xl border bg-card">
        {state.participants.map((p) => {
          const isMe = p.id === state.me?.id
          return (
            <li key={p.id} className="flex items-center gap-3 px-4 py-3">
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary font-serif font-bold text-primary"
              >
                {p.name.charAt(0).toUpperCase()}
              </span>
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="flex flex-wrap items-center gap-2 font-medium">
                  <span className="truncate">{p.name}</span>
                  {p.isCreator && (
                    <span className="rounded-full bg-accent px-2 py-0.5 text-xs text-accent-foreground">Anfitrión</span>
                  )}
                  {isMe && <span className="rounded-full bg-secondary px-2 py-0.5 text-xs text-primary">Tú</span>}
                </span>
                <a
                  href={p.wishlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
                >
                  Ver wishlist
                  <ExternalLink className="size-3" aria-hidden="true" />
                  <span className="sr-only">de {p.name} en Steam (se abre en una pestaña nueva)</span>
                </a>
                {p.categories?.length > 0 && (
                  <CategoryChips ids={p.categories} className="mt-2" />
                )}
              </div>
              {canRemove && !p.isCreator && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => remove(p.id, p.name)}
                  aria-label={`Quitar a ${p.name}`}
                >
                  <X className="size-4" aria-hidden="true" />
                </Button>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
