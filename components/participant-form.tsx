'use client'

import { useId, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

type Props = {
  submitLabel: string
  onSubmit: (values: { name: string; wishlist: string }) => Promise<void>
  note?: string
}

export function ParticipantForm({ submitLabel, onSubmit, note }: Props) {
  const id = useId()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setPending(true)
    setError(null)
    try {
      await onSubmit({
        name: String(form.get('name') ?? ''),
        wishlist: String(form.get('wishlist') ?? ''),
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Algo ha salido mal.')
      setPending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor={`${id}-name`}>Tu nombre</Label>
        <Input
          id={`${id}-name`}
          name="name"
          required
          maxLength={32}
          autoComplete="nickname"
          placeholder="Ej. Lucía"
          className="h-11 bg-card"
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor={`${id}-wishlist`}>Tu wishlist de Steam</Label>
        <Input
          id={`${id}-wishlist`}
          name="wishlist"
          required
          maxLength={200}
          inputMode="url"
          placeholder="store.steampowered.com/wishlist/id/tu-usuario"
          aria-describedby={`${id}-wishlist-hint`}
          className="h-11 bg-card"
        />
        <p id={`${id}-wishlist-hint`} className="text-sm leading-relaxed text-muted-foreground">
          Vale el enlace de tu wishlist, de tu perfil de Steam o tu SteamID64. Asegúrate de que tu
          wishlist sea pública.
        </p>
      </div>
      {error && (
        <p role="alert" className="text-sm font-medium text-accent">
          {error}
        </p>
      )}
      <Button type="submit" size="lg" disabled={pending} className="h-11">
        {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        {submitLabel}
      </Button>
      {note && <p className="text-sm leading-relaxed text-muted-foreground">{note}</p>}
    </form>
  )
}
