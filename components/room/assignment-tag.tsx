'use client'

import { useState } from 'react'
import { ExternalLink, Eye, EyeOff, Wallet } from 'lucide-react'
import { CategoryChips } from '@/components/category-chips'
import { SteamPanel } from '@/components/steam-panel'
import { Button } from '@/components/ui/button'
import type { CategoryId } from '@/lib/steam-categories'
import { formatBudget } from '@/lib/types'

type Props = {
  assignment: { name: string; wishlistUrl: string; categories: CategoryId[] }
  budget: number | null
}

export function AssignmentTag({ assignment, budget }: Props) {
  const [revealed, setRevealed] = useState(false)

  return (
    <SteamPanel
      title="Tu amigo invisible"
      meta={
        <span className="flex items-center gap-1.5">
          <EyeOff className="size-3.5" aria-hidden="true" />
          Solo tú lo ves
        </span>
      }
    >
      {revealed ? (
        <div className="flex animate-in flex-col gap-4 fade-in zoom-in-95 duration-500">
          <p className="text-xs font-bold tracking-[0.14em] text-mist uppercase">
            Este año le regalas a
          </p>
          <p className="font-display text-5xl leading-none font-bold break-words text-heading uppercase md:text-6xl">
            {assignment.name}
          </p>
          {budget !== null && (
            <p className="flex w-fit items-center gap-2 rounded-sm bg-citrus px-2.5 py-1 text-sm font-bold text-citrus-foreground">
              <Wallet className="size-4" aria-hidden="true" />
              Presupuesto orientativo {formatBudget(budget)}
            </p>
          )}
          {assignment.categories?.length > 0 && (
            <div className="flex flex-col gap-2">
              <p className="text-sm leading-relaxed text-mist">
                Le gustan estas categorías de Steam:
              </p>
              <CategoryChips ids={assignment.categories} />
            </div>
          )}
          <div className="flex flex-wrap gap-3 pt-1">
            <Button
              size="lg"
              render={
                <a href={assignment.wishlistUrl} target="_blank" rel="noopener noreferrer" />
              }
              nativeButton={false}
              className="h-11 font-display text-base font-bold tracking-wide uppercase"
            >
              Abrir su wishlist de Steam
              <ExternalLink className="size-4" aria-hidden="true" />
            </Button>
            <Button variant="outline" size="lg" onClick={() => setRevealed(false)} className="h-11">
              <EyeOff className="size-4" aria-hidden="true" />
              Ocultar
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-start gap-4">
          <p className="text-xs font-bold tracking-[0.14em] text-mist uppercase">
            Este año le regalas a
          </p>
          <p
            className="font-display text-5xl leading-none font-bold text-steel select-none md:text-6xl"
            aria-hidden="true"
          >
            ••••••
          </p>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => setRevealed(true)}
            className="h-11 font-display text-base font-bold tracking-wide uppercase"
          >
            <Eye className="size-4" aria-hidden="true" />
            Descubrir a quién le regalo
          </Button>
        </div>
      )}

      <p className="border-t border-border/70 pt-4 text-sm leading-relaxed text-mist">
        Shhh. Solo tú puedes ver esto. Nadie más sabe a quién te ha tocado.
      </p>
    </SteamPanel>
  )
}
