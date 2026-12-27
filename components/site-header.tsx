import Link from 'next/link'
import { Gift } from 'lucide-react'

export function SiteHeader() {
  return (
    <>
      <div
        aria-hidden="true"
        className="h-1.5 bg-[linear-gradient(90deg,var(--accent)_0_35%,var(--gold)_35%_50%,var(--primary)_50%_85%,var(--accent)_85%_100%)]"
      />
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
      <Link href="/" className="flex items-center gap-2 font-serif text-lg font-bold">
        <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
          <Gift className="size-4" aria-hidden="true" />
        </span>
        Santa Invisible
      </Link>
      </header>
    </>
  )
}
