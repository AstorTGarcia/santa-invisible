import { categoryLabel, type CategoryId } from '@/lib/steam-categories'
import { cn } from '@/lib/utils'

export function CategoryChips({ ids, className }: { ids: CategoryId[]; className?: string }) {
  if (ids.length === 0) return null
  return (
    <ul className={cn('flex flex-wrap gap-1.5', className)}>
      {ids.map((id) => (
        <li key={id} className="rounded-sm bg-azure/15 px-2 py-0.5 text-xs leading-5 text-azure">
          {categoryLabel(id)}
        </li>
      ))}
    </ul>
  )
}
