'use client'

import { useState } from 'react'
import { ExternalLink, Eye, EyeOff, Wallet } from 'lucide-react'
import { CategoryChips } from '@/components/category-chips'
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
    <section aria-labelledby="assignment-title" className="relative pt-6">
      <div
        aria-hidden="true"
        className="absolute top-0 left-14 h-10 w-px origin-bottom -rotate-12 bg-accent"
      />
      <div className="relative -rotate-1 rounded-2xl rounded-tl-[2.5rem] border-2 border-primary bg-card p-6 shadow-md md:p-8">
        <span
          aria-hidden="true"
          className="absolute top-5 left-5 size-4 rounded-full border-2 border-primary bg-background"
        />
        <div className="flex flex-col gap-6 pl-8">
          <h2 id="assignment-title" className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
            Este año le regalas a
          </h2>

          {revealed ? (
            <div className="flex flex-col gap-5 animate-in fade-in zoom-in-95 duration-500">
              <p className="font-serif text-5xl leading-none font-bold break-words text-primary md:text-6xl">
                {assignment.name}
              </p>
              {budget !== null && (
                <p className="flex w-fit items-center gap-2 rounded-full bg-gold px-3 py-1 text-sm font-semibold whitespace-nowrap text-gold-foreground">
                  <Wallet className="size-4" aria-hidden="true" />
                  Gasta aprox. {formatBudget(budget)}
                </p>
              )}
              {assignment.categories?.length > 0 && (
                <div className="flex flex-col gap-2">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Le gustan estas categorías de Steam:
                  </p>
                  <CategoryChips ids={assignment.categories} />
                </div>
              )}
              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  render={<a href={assignment.wishlistUrl} target="_blank" rel="noopener noreferrer" />}
                  nativeButton={false}
                  className="h-11"
                >
                  Abrir su wishlist de Steam
                  <ExternalLink className="size-4" aria-hidden="true" />
                </Button>
                <Button variant="ghost" size="lg" onClick={() => setRevealed(false)} className="h-11">
                  <EyeOff className="size-4" aria-hidden="true" />
                  Ocultar
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-start gap-4">
              <p className="font-serif text-5xl leading-none font-bold text-muted-foreground/40 select-none md:text-6xl" aria-hidden="true">
                ••••••
              </p>
              <Button
                size="lg"
                onClick={() => setRevealed(true)}
                className="h-11 bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <Eye className="size-4" aria-hidden="true" />
                Descubrir a quién le regalo
              </Button>
            </div>
          )}

          <p className="text-sm leading-relaxed text-muted-foreground">
            Shhh. Solo tú puedes ver esto. Nadie más sabe a quién te ha tocado.
          </p>
        </div>
      </div>
    </section>
  )
}
