'use client'

import { useState, type FormEvent } from 'react'
import { Check, Loader2, Wallet } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { request } from '@/lib/api-client'

type Props = {
  code: string
  budget: number | null
  onSaved: () => void
}

export function BudgetForm({ code, budget, onSaved }: Props) {
  const [value, setValue] = useState(budget ? String(budget) : '')
  const [pending, setPending] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function save(next: number | null, input: string) {
    setPending(true)
    setError(null)
    setSaved(false)
    try {
      await request(`/api/rooms/${code}`, {
        method: 'PATCH',
        body: JSON.stringify({ budget: next }),
      })
      setValue(input)
      setSaved(true)
      onSaved()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo guardar el presupuesto.')
    } finally {
      setPending(false)
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmed = value.trim().replace(',', '.')
    if (trimmed === '') {
      void save(null, '')
      return
    }
    const parsed = Number(trimmed)
    if (!Number.isFinite(parsed)) {
      setError('Escribe una cantidad en euros, por ejemplo 15.')
      return
    }
    void save(parsed, trimmed)
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3">
      <Label htmlFor="budget" className="flex items-center gap-2 text-primary-foreground">
        <Wallet className="size-4" aria-hidden="true" />
        Presupuesto orientativo
      </Label>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground"
          >
            €
          </span>
          <Input
            id="budget"
            name="budget"
            inputMode="decimal"
            autoComplete="off"
            placeholder="Sin límite"
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              setSaved(false)
            }}
            aria-describedby="budget-help"
            className="h-11 w-32 bg-background pl-7 text-foreground"
          />
        </div>
        <Button type="submit" disabled={pending} className="h-11">
          {pending ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Check className="size-4" aria-hidden="true" />}
          Guardar
        </Button>
      </div>
      <p id="budget-help" className="text-sm leading-relaxed text-primary-foreground/75">
        {budget
          ? 'Lo verán todos los participantes como referencia de cuánto gastar. Déjalo vacío para quitarlo.'
          : 'Opcional. Todos verán una cantidad aproximada para gastar en su regalo.'}
      </p>
      {saved && !error && (
        <p role="status" className="text-sm font-medium text-gold">
          Presupuesto guardado.
        </p>
      )}
      {error && (
        <p role="alert" className="text-sm font-medium text-gold">
          {error}
        </p>
      )}
    </form>
  )
}
