'use client'

import { useId } from 'react'
import {
  BookOpen,
  Boxes,
  Brain,
  Car,
  Coffee,
  Cog,
  Compass,
  Crosshair,
  Dices,
  Earth,
  EyeOff,
  Footprints,
  Ghost,
  Globe,
  Hammer,
  Handshake,
  Puzzle,
  Shield,
  Skull,
  Sparkles,
  Swords,
  Tent,
  Trophy,
  User,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { CATEGORIES, MAX_CATEGORIES, type CategoryId } from '@/lib/steam-categories'

const ICONS: Record<CategoryId, LucideIcon> = {
  action: Swords,
  adventure: Compass,
  rpg: Dices,
  strategy: Brain,
  simulation: Cog,
  casual: Coffee,
  indie: Sparkles,
  sports: Trophy,
  racing: Car,
  shooter: Crosshair,
  fighting: Shield,
  horror: Ghost,
  survival: Tent,
  platformer: Footprints,
  puzzle: Puzzle,
  multiplayer: Users,
  singleplayer: User,
  coop: Handshake,
  mmo: Earth,
  'open-world': Globe,
  sandbox: Boxes,
  building: Hammer,
  roguelike: Skull,
  stealth: EyeOff,
  'story-rich': BookOpen,
}

type Props = {
  value: CategoryId[]
  onChange: (value: CategoryId[]) => void
}

export function CategoryPicker({ value, onChange }: Props) {
  const id = useId()
  const hintId = `${id}-hint`
  const atMax = value.length >= MAX_CATEGORIES

  function toggle(category: CategoryId) {
    onChange(value.includes(category) ? value.filter((item) => item !== category) : [...value, category])
  }

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="text-sm font-medium">Tus gustos en Steam</legend>
      <div className="flex items-start justify-between gap-3">
        <p id={hintId} className="text-sm leading-relaxed text-muted-foreground">
          Marca hasta {MAX_CATEGORIES} categorías que te gusten. El resto de la sala las verá para
          acertar con tu regalo.
        </p>
        <span className="shrink-0 rounded-full bg-secondary px-2.5 py-1 text-xs leading-none font-medium text-secondary-foreground tabular-nums">
          {value.length}/{MAX_CATEGORIES}
        </span>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-describedby={hintId}>
        {CATEGORIES.map((category) => {
          const checked = value.includes(category.id)
          const Icon = ICONS[category.id]
          return (
            <label key={category.id} className="cursor-pointer">
              <input
                type="checkbox"
                className="peer sr-only"
                checked={checked}
                disabled={!checked && atMax}
                onChange={() => toggle(category.id)}
              />
              <span className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-sm leading-none text-foreground transition-colors hover:border-primary/70 hover:bg-secondary peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background peer-disabled:cursor-not-allowed peer-disabled:opacity-40">
                <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                {category.label}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
