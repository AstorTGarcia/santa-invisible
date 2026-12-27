import { categoryLabel, type CategoryId } from '@/lib/steam-categories'
import { cn } from '@/lib/utils'

export function CategoryChips({ ids, className }: { ids: CategoryId[]; className?: string }) {
  if (ids.length === 0) return null
  return (
    <ul className={cn('flex flex-wrap gap-1.5', className)}>
      {ids.map((id) => (
        <li
          key={id}
          className="rounded-full border border-border bg-secondary px-2.5 py-0.5 text-xs leading-5 text-secondary-foreground"
        >
          {categoryLabel(id)}
        </li>
      ))}
    </ul>
  )
}
