import Link from 'next/link'
import { Gamepad2 } from 'lucide-react'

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
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs leading-relaxed text-mist">
          Proyecto fan sin ánimo de lucro. No está afiliado a Valve Corporation. Steam es una marca
          registrada de Valve Corporation.
        </p>
      </div>
    </footer>
  )
}
