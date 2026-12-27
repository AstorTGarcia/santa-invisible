'use client'

import { useRouter } from 'next/navigation'
import { useId, useState } from 'react'
import { ArrowRight, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

type Props = {
  variant?: 'panel' | 'search'
}

export function JoinByCode({ variant = 'panel' }: Props) {
  const router = useRouter()
  const id = useId()
  const [code, setCode] = useState('')
  const valid = /^[A-Z0-9]{6}$/.test(code)

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (valid) router.push(`/sala/${code}`)
  }

  function handleChange(value: string) {
    setCode(value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6))
  }

  if (variant === 'search') {
    return (
      <form
        onSubmit={submit}
        role="search"
        aria-label="Buscar sala por código"
        className="flex w-full items-center sm:w-auto"
      >
        <Label htmlFor={`${id}-code`} className="sr-only">
          Código de sala
        </Label>
        <Input
          id={`${id}-code`}
          value={code}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="Código de sala"
          autoComplete="off"
          spellCheck={false}
          className="h-9 rounded-r-none border-input/50 bg-abyss/60 font-mono text-sm tracking-[0.2em] uppercase sm:w-56"
        />
        <Button
          type="submit"
          variant="steam"
          size="icon"
          disabled={!valid}
          aria-label="Buscar sala"
          className="h-9 w-10 rounded-l-none"
        >
          <Search className="size-4" aria-hidden="true" />
        </Button>
      </form>
    )
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <Label htmlFor={`${id}-code`}>Código de sala</Label>
      <div className="flex gap-2">
        <Input
          id={`${id}-code`}
          value={code}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="ABC123"
          autoComplete="off"
          spellCheck={false}
          className="h-11 font-mono text-lg tracking-[0.3em] uppercase"
        />
        <Button
          type="submit"
          variant="secondary"
          size="lg"
          disabled={!valid}
          className="h-11 font-display text-base font-bold tracking-wide uppercase"
        >
          Entrar
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
      <p className="text-sm leading-relaxed text-mist">
        Son 6 caracteres. Te lo pasa quien crea la sala.
      </p>
    </form>
  )
}
