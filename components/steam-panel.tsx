import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = {
  title: string
  meta?: ReactNode
  children: ReactNode
  className?: string
  bodyClassName?: string
  id?: string
}

export function SteamPanel({ title, meta, children, className, bodyClassName, id }: Props) {
  return (
    <section
      id={id}
      aria-label={title}
      className={cn('steam-panel flex scroll-mt-28 flex-col overflow-hidden rounded-sm', className)}
    >
      <div className="flex items-center justify-between gap-3 border-b border-abyss/70 bg-abyss/55 px-5 py-3 shadow-[inset_0_-1px_0_rgb(255_255_255/0.04)]">
        <h2 className="font-display text-lg leading-none font-bold tracking-wide text-heading uppercase">
          {title}
        </h2>
        {meta ? (
          <span className="text-xs font-semibold tracking-wide text-mist uppercase">{meta}</span>
        ) : null}
      </div>
      <div className={cn('flex flex-1 flex-col gap-5 p-5 md:p-6', bodyClassName)}>{children}</div>
    </section>
  )
}
