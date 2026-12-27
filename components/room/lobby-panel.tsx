'use client'

import { useState } from 'react'
import { Loader2, Shuffle, Wallet } from 'lucide-react'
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
      <section className="flex flex-col gap-4 rounded-2xl border bg-card p-6 md:p-8">
        <div className="flex items-center gap-3">
          <span className="relative flex size-3" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex size-3 rounded-full bg-accent" />
          </span>
          <h2 className="font-serif text-xl font-bold">Esperando al anfitrión</h2>
        </div>
        <p className="leading-relaxed text-muted-foreground">
          Ya estás dentro. Cuando el anfitrión inicie el sorteo, aquí aparecerá a quién te toca
          regalar. No hace falta recargar la página.
        </p>
        {state.budget !== null && (
          <p className="flex items-center gap-2 rounded-xl bg-secondary px-4 py-3 text-sm">
            <Wallet className="size-4 text-gold" aria-hidden="true" />
            <span>
              Presupuesto orientativo: <strong className="font-semibold">{formatBudget(state.budget)}</strong>
            </span>
          </p>
        )}
        <Button
          variant="ghost"
          className="w-fit text-muted-foreground"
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
          <p role="alert" className="text-sm font-medium text-accent">
            {error}
          </p>
        )}
      </section>
    )
  }

  return (
    <section className="flex flex-col gap-5 rounded-2xl bg-primary p-6 text-primary-foreground md:p-8">
      <div className="flex flex-col gap-2">
        <h2 className="font-serif text-2xl font-bold">Eres el anfitrión</h2>
        <p className="leading-relaxed text-primary-foreground/80">
          {missing > 0
            ? `Faltan ${missing} ${missing === 1 ? 'persona' : 'personas'} para poder sortear (mínimo ${state.minParticipants}).`
            : `Hay ${count} participantes. Cuando estéis todos, comienza el sorteo. Después ya no podrá entrar nadie más.`}
        </p>
        <p className="text-sm leading-relaxed text-primary-foreground/85">
          Si a los 30 minutos de crearla hay menos de 2 personas, la sala se borra sola.
        </p>
      </div>
      <div className="border-t border-primary-foreground/20 pt-5">
        <BudgetForm code={state.code} budget={state.budget} onSaved={onChange} />
      </div>
      <Button
        size="lg"
        disabled={pending || missing > 0}
        onClick={() => run(() => request(`/api/rooms/${state.code}/start`, { method: 'POST' }))}
        className="h-12 w-full bg-accent text-base text-accent-foreground hover:bg-accent/90 sm:w-fit"
      >
        {pending ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Shuffle className="size-4" aria-hidden="true" />}
        Comenzar sorteo
      </Button>
      {error && (
        <p role="alert" className="text-sm font-medium">
          {error}
        </p>
      )}
    </section>
  )
}
