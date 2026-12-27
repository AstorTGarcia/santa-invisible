import { Check, Gift } from 'lucide-react'
import { CreateRoom } from '@/components/home/create-room'
import { JoinByCode } from '@/components/home/join-by-code'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { SteamPanel } from '@/components/steam-panel'
import { Button } from '@/components/ui/button'

const rules = [
  'Nadie se regala a sí mismo.',
  'Cada persona recibe el regalo de otra distinta.',
  'Mínimo 2 participantes para poder sortear.',
  'Si a los 30 minutos hay menos de 2 personas, la sala se borra sola.',
  'El presupuesto es orientativo: lo fija el anfitrión antes del sorteo.',
]

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />

      <div className="flex-1">
        <section className="border-b border-steel/70 bg-abyss">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:py-14">
            <div className="flex max-w-2xl flex-col gap-4">
              <p className="inline-flex w-fit items-center gap-1.5 rounded-sm bg-citrus px-2 py-1 text-xs leading-none font-bold tracking-wide text-citrus-foreground uppercase">
                <Gift className="size-3.5" aria-hidden="true" />
                Amigo invisible para gamers
              </p>
              <h1 className="font-display text-5xl leading-[0.92] font-bold tracking-tight text-heading uppercase text-balance md:text-7xl">
                Regala juegos que de verdad quieren.
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-pretty text-foreground md:text-lg">
                Monta una sala de Santa invisible, que cada uno deje su wishlist de Steam y marque
                sus gustos de juegos, y fija un presupuesto orientativo. El sorteo decide el resto:
                nadie se toca a sí mismo y nadie se repite.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button
                render={<a href="#crear" />}
                nativeButton={false}
                size="lg"
                className="h-12 px-6 font-display text-lg font-bold tracking-wide uppercase"
              >
                Crear sala
              </Button>
            </div>
          </div>
        </section>

        <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-5 py-9 md:gap-14 md:py-12">
          <section aria-label="Empieza tu sala" className="grid items-start gap-6 lg:grid-cols-[1.3fr_0.9fr] lg:gap-8">
            <SteamPanel id="crear" title="Nueva sala" meta="Tú eres el anfitrión">
              <p className="text-sm leading-relaxed text-mist">
                Rellena tu ficha. Al crearla se genera un código de 6 letras para invitar a tu
                grupo.
              </p>
              <CreateRoom />
            </SteamPanel>

            <div className="flex flex-col gap-6">
              <SteamPanel id="unirse" title="Unirse con código">
                <p className="text-sm leading-relaxed text-mist">
                  ¿Te han pasado un código de 6 caracteres? Entra en la sala y añade tu wishlist.
                </p>
                <JoinByCode />
              </SteamPanel>

              <SteamPanel id="reglas" title="Reglas del sorteo">
                <ul className="flex flex-col gap-2.5">
                  {rules.map((rule) => (
                    <li key={rule} className="flex gap-2.5 text-sm leading-relaxed text-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-citrus" aria-hidden="true" />
                      {rule}
                    </li>
                  ))}
                </ul>
              </SteamPanel>
            </div>
          </section>
        </main>
      </div>

      <SiteFooter />
    </div>
  )
}
