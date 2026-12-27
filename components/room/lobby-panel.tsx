'use client'

import { useState } from 'react'
import { Loader2, Shuffle, Wallet } from 'lucide-react'
import { SteamPanel } from '@/components/steam-panel'
import { Button } from '@/components/ui/button'
import { request } from '@/lib/api-client'
import { formatBudget, type RoomState } from '@/lib/types'
import { BudgetForm } from './budget-form'

export function LobbyPanel({ state, onChange }: { state: RoomState; onChange: () => void }) {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const count = state.participants.length
  const missing = Math.max(0, state.minParticipants - count)

  async function run(action: () => Promise<unknown>) {
    setPending(true)
    setError(null)
    try {
      await action()
      onChange()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Algo ha salido mal.')
    } finally {
      setPending(false)
    }
  }

  if (!state.me?.isCreator) {
    return (
      <SteamPanel title="Sala de espera" meta="En directo">
        <div className="flex items-start gap-2.5">
          <span className="relative mt-1.5 flex size-2.5 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-citrus opacity-60" />
            <span className="relative inline-flex size-2.5 rounded-full bg-citrus" />
          </span>
          <p className="leading-relaxed text-foreground">
            Ya estás dentro. Cuando el anfitrión inicie el sorteo, aquí aparecerá a quién te toca
            regalar. No hace falta recargar la página.
          </p>
        </div>
        {state.budget !== null && (
          <p className="flex items-center gap-2 rounded-sm border border-border bg-well px-3 py-2.5 text-sm">
            <Wallet className="size-4 text-citrus" aria-hidden="true" />
            <span>
              Presupuesto orientativo:{' '}
              <strong className="font-semibold text-heading">{formatBudget(state.budget)}</strong>
            </span>
          </p>
        )}
        <Button
          variant="ghost"
          className="w-fit"
          disabled={pending}
          onClick={() =>
            run(() =>
              request(`/api/rooms/${state.code}/participants/${state.me!.id}`, { method: 'DELETE' }),
            )
          }
        >
          Salir de la sala
        </Button>
        {error && (
          <p role="alert" className="text-sm font-semibold text-destructive">
            {error}
          </p>
        )}
      </SteamPanel>
    )
  }

  return (
    <SteamPanel
      title="Panel del anfitrión"
      meta={`${count} ${count === 1 ? 'participante' : 'participantes'}`}
    >
      <div className="flex flex-col gap-2">
        <p className="leading-relaxed text-foreground">
          {missing > 0
            ? `Faltan ${missing} ${missing === 1 ? 'persona' : 'personas'} para poder sortear (mínimo ${state.minParticipants}).`
            : `Ya estáis todos. Cuando lo tengas listo, comienza el sorteo: después ya no podrá entrar nadie más.`}
        </p>
        <p className="text-sm leading-relaxed text-mist">
          Si a los 30 minutos de crearla hay menos de 2 personas, la sala se borra sola.
        </p>
      </div>
      <div className="border-t border-border/70 pt-5">
        <BudgetForm code={state.code} budget={state.budget} onSaved={onChange} />
      </div>
      <Button
        size="lg"
        disabled={pending || missing > 0}
        onClick={() => run(() => request(`/api/rooms/${state.code}/start`, { method: 'POST' }))}
        className="h-12 w-full font-display text-lg font-bold tracking-wide uppercase sm:w-fit"
      >
        {pending ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Shuffle className="size-4" aria-hidden="true" />
        )}
        Comenzar sorteo
      </Button>
      {error && (
        <p role="alert" className="text-sm font-semibold text-destructive">
          {error}
        </p>
      )}
    </SteamPanel>
  )
}
