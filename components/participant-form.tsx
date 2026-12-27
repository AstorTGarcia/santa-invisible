'use client'

import { useId, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { CategoryPicker } from '@/components/category-picker'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { CategoryId } from '@/lib/steam-categories'

type Props = {
  submitLabel: string
  onSubmit: (values: { name: string; wishlist: string; categories: CategoryId[] }) => Promise<void>
  note?: string
}

export function ParticipantForm({ submitLabel, onSubmit, note }: Props) {
  const id = useId()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [categories, setCategories] = useState<CategoryId[]>([])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    if (categories.length === 0) {
      setError('Marca al menos una categoría de Steam que te guste.')
      return
    }
    setPending(true)
    setError(null)
    try {
      await onSubmit({
        name: String(form.get('name') ?? ''),
        wishlist: String(form.get('wishlist') ?? ''),
        categories,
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
          className="h-11"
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
          className="h-11"
        />
        <p id={`${id}-wishlist-hint`} className="text-sm leading-relaxed text-mist">
          Vale el enlace de tu wishlist, de tu perfil de Steam o tu SteamID64. Asegúrate de que tu
          wishlist sea pública.
        </p>
      </div>
      <CategoryPicker
        value={categories}
        onChange={(next) => {
          setCategories(next)
          setError(null)
        }}
      />
      {error && (
        <p role="alert" className="text-sm font-semibold text-destructive">
          {error}
        </p>
      )}
      <Button
        type="submit"
        size="lg"
        disabled={pending}
        className="h-11 font-display text-base font-bold tracking-wide uppercase"
      >
        {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        {submitLabel}
      </Button>
      {note && <p className="text-sm leading-relaxed text-mist">{note}</p>}
    </form>
  )
}
