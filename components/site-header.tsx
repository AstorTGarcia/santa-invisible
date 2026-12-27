'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Gamepad2, Gift } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { JoinByCode } from '@/components/home/join-by-code'
import { cn } from '@/lib/utils'

const MAIN_NAV = [
  { href: '/', label: 'Inicio', match: 'home' as const },
  { href: '/#crear', label: 'Crear sala' },
  { href: '/#unirse', label: 'Unirse' },
]

const STRIP_LINKS = [
  { href: '/#crear', label: 'Nueva sala' },
  { href: '/#reglas', label: 'Reglas del sorteo' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const isHome = pathname === '/'

  return (
    <>
      <header className="bg-abyss">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 px-5 sm:gap-x-7">
          <Link href="/" className="flex items-center gap-2.5 py-3.5 sm:gap-3 sm:py-4">
            <span className="flex size-9 items-center justify-center rounded-full border border-azure/40 bg-linear-to-br from-steel to-abyss shadow-[inset_0_1px_0_rgb(255_255_255/0.15)] sm:size-10">
              <Gamepad2 className="size-4.5 text-azure sm:size-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="font-display text-lg leading-none font-bold tracking-[0.06em] text-heading uppercase sm:text-[22px]">
                Santa Invisible
              </span>
              <span className="mt-1 hidden text-[10px] leading-none font-semibold tracking-[0.22em] text-mist uppercase sm:block">
                Amigo invisible · Steam
              </span>
            </span>
          </Link>

          <nav aria-label="Navegación principal" className="hidden self-stretch md:flex">
            {MAIN_NAV.map((item) => {
              const active = item.match === 'home' && isHome
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative flex items-center px-3 text-[13px] font-semibold tracking-wide uppercase transition-colors',
                    active ? 'text-steam' : 'text-foreground hover:text-heading',
                  )}
                >
                  {item.label}
                  {active && (
                    <span aria-hidden="true" className="absolute inset-x-3 bottom-0 h-[3px] bg-steam" />
                  )}
                </Link>
              )
            })}
          </nav>

          <div className="ml-auto py-3">
            <Button
              render={<a href="/#crear" />}
              nativeButton={false}
              size="sm"
              className="h-8 px-3 text-xs font-bold tracking-wide uppercase"
            >
              <Gift className="size-3.5" aria-hidden="true" />
              Crear sala
            </Button>
          </div>
        </div>

        <nav
          aria-label="Navegación principal móvil"
          className="flex gap-5 overflow-x-auto px-5 pb-3 md:hidden"
        >
          {MAIN_NAV.map((item) => {
            const active = item.match === 'home' && isHome
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'border-b-2 pb-0.5 text-xs font-semibold tracking-wide whitespace-nowrap uppercase',
                  active ? 'border-steam text-steam' : 'border-transparent text-foreground',
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>
      </header>

      <div className="steam-bar border-y border-abyss/80 shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-2.5">
          <nav aria-label="Secciones" className="flex items-center gap-5 overflow-x-auto">
            {STRIP_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13px] font-medium whitespace-nowrap text-foreground transition-colors hover:text-heading"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto w-full sm:w-auto">
            <JoinByCode variant="search" />
          </div>
        </div>
      </div>
    </>
  )
}
