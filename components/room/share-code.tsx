'use client'

import { useState } from 'react'
import { Check, Link2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ShareCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/sala/${code}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-3 rounded-xl border bg-card px-4 py-2">
        <span className="text-sm text-muted-foreground">Código</span>
        <span className="font-mono text-2xl font-bold tracking-[0.25em] text-primary">{code}</span>
      </div>
      <Button variant="outline" size="lg" onClick={copyLink} className="h-11">
        {copied ? <Check className="size-4" aria-hidden="true" /> : <Link2 className="size-4" aria-hidden="true" />}
        <span aria-live="polite">{copied ? 'Enlace copiado' : 'Copiar enlace'}</span>
      </Button>
    </div>
  )
}
