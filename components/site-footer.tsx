import Link from 'next/link'
import { Gamepad2 } from 'lucide-react'

function GithubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.17a10.9 10.9 0 0 1 2.87-.39c.97.01 1.96.13 2.87.39 2.19-1.49 3.15-1.17 3.15-1.17.62 1.58.23 2.75.11 3.04.73.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

const links = [
  { href: '/#crear', label: 'Nueva sala' },
  { href: '/#unirse', label: 'Unirse con código' },
  { href: 'https://store.steampowered.com/wishlist/', label: 'Wishlist en Steam', external: true },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-abyss/80 bg-abyss">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 md:flex-row md:justify-between">
        <div className="flex max-w-sm flex-col gap-3">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-full border border-azure/40 bg-steel">
              <Gamepad2 className="size-4 text-azure" aria-hidden="true" />
            </span>
            <span className="font-display text-lg font-bold tracking-wide text-heading uppercase">
              Santa Invisible
            </span>
          </Link>
          <p className="text-sm leading-relaxed text-mist">
            Amigo invisible para gamers: wishlists de Steam, gustos por categorías y un sorteo
            limpio en el que nadie se regala a sí mismo.
          </p>
        </div>
        <nav aria-label="Pie de página" className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm">
          {links.map((link) =>
            link.external ? (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit text-steam hover:text-azure"
              >
                {link.label}
              </a>
            ) : (
              <Link key={link.href} href={link.href} className="w-fit text-steam hover:text-azure">
                {link.label}
              </Link>
            ),
          )}
        </nav>
      </div>
      <div className="border-t border-steel/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-5 text-xs leading-relaxed text-mist sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <p>
            Proyecto fan sin ánimo de lucro. No está afiliado a Valve Corporation. Steam es una marca
            registrada de Valve Corporation.
          </p>
          <a
            href="https://github.com/AstorTGarcia"
            target="_blank"
            rel="noopener noreferrer author"
            aria-label="Creado por AstorTGarcia en GitHub"
            className="group flex w-fit shrink-0 items-center gap-2 text-mist/80 transition-colors hover:text-azure focus-visible:text-azure"
          >
            <GithubMark className="size-3.5 opacity-70 transition-opacity group-hover:opacity-100" />
            <span>
              Creado por{' '}
              <span className="font-medium text-mist underline decoration-steel decoration-dotted underline-offset-4 transition-colors group-hover:text-azure group-hover:decoration-azure">
                AstorTGarcia
              </span>
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
