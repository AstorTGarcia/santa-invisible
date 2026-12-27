'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function JoinByCode() {
  const router = useRouter()
  const [code, setCode] = useState('')
  const valid = /^[A-Z0-9]{6}$/.test(code)

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        if (valid) router.push(`/sala/${code}`)
      }}
      className="flex flex-col gap-2"
    >
      <Label htmlFor="room-code">Código de sala</Label>
      <div className="flex gap-2">
        <Input
          id="room-code"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6))}
          placeholder="ABC123"
          autoComplete="off"
          spellCheck={false}
          className="h-11 bg-card font-mono text-lg tracking-[0.3em] uppercase"
        />
        <Button type="submit" size="lg" variant="secondary" disabled={!valid} className="h-11">
          Entrar
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </form>
  )
}
