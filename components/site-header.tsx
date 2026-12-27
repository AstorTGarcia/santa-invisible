import Link from 'next/link'
import { Gift } from 'lucide-react'

export function SiteHeader() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
      <Link href="/" className="flex items-center gap-2 font-serif text-lg font-bold">
        <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
          <Gift className="size-4" aria-hidden="true" />
        </span>
        Santa Invisible
      </Link>
    </header>
  )
}
