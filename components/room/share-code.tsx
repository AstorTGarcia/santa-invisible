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
      <div className="flex items-center gap-3 rounded-sm border border-input/60 bg-well px-4 py-2.5 shadow-[inset_0_1px_4px_rgb(0_0_0/0.5)]">
        <span className="text-xs font-bold tracking-[0.08em] text-mist uppercase">Código</span>
        <span className="font-mono text-2xl leading-none font-bold tracking-[0.28em] text-citrus">
          {code}
        </span>
      </div>
      <Button variant="outline" size="lg" onClick={copyLink} className="h-11">
        {copied ? (
          <Check className="size-4" aria-hidden="true" />
        ) : (
          <Link2 className="size-4" aria-hidden="true" />
        )}
        <span aria-live="polite">{copied ? 'Enlace copiado' : 'Copiar enlace'}</span>
      </Button>
    </div>
  )
}
