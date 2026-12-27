import { Gift } from 'lucide-react'
import { CreateRoom } from '@/components/home/create-room'
import { JoinByCode } from '@/components/home/join-by-code'
import { SiteHeader } from '@/components/site-header'

const steps = [
  {
    title: 'Crea la sala',
    text: 'Pon tu nombre, tu wishlist y tus gustos de Steam. Recibirás un código de 6 letras.',
  },
  {
    title: 'Comparte el código',
    text: 'Tus amigos entran con su nombre, su wishlist y sus categorías favoritas de Steam.',
  },
  {
    title: 'Pon presupuesto y sortea',
    text: 'Indica cuánto gastar aproximadamente y pulsa comenzar. A cada uno le toca alguien distinto.',
  },
]

export default function HomePage() {
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="mx-auto grid max-w-6xl gap-12 px-5 pt-8 pb-20 md:grid-cols-[1.1fr_1fr] md:gap-16 md:pt-16">
        <section className="flex flex-col gap-10">
          <div className="flex flex-col gap-5">
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-gold px-3 py-1 text-sm font-semibold text-gold-foreground">
              <Gift className="size-4" aria-hidden="true" />
              Amigo invisible para gamers
            </p>
            <h1 className="font-serif text-5xl leading-[1.02] font-bold tracking-tight text-balance md:text-7xl">
              Regala juegos que de verdad quieren.
            </h1>
            <p className="max-w-lg text-lg leading-relaxed text-pretty text-muted-foreground">
              Monta una sala de Santa invisible, que cada uno deje su wishlist de Steam y marque
              sus gustos de juegos, y fija un presupuesto orientativo. El sorteo decide el resto:
              nadie se toca a sí mismo y nadie se repite.
            </p>
          </div>

          <ol className="flex flex-col gap-5">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-primary font-serif font-bold text-primary"
                >
                  {i + 1}
                </span>
                <div className="flex flex-col gap-1">
                  <h2 className="font-semibold">{step.title}</h2>
                  <p className="leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="create-title" className="flex flex-col gap-6">
          <div className="flex flex-col gap-6 rounded-2xl border bg-card p-6 shadow-sm md:p-8">
            <div className="flex flex-col gap-1">
              <h2 id="create-title" className="font-serif text-2xl font-bold">
                Nueva sala
              </h2>
              <p className="text-muted-foreground">Serás el anfitrión y quien inicia el sorteo.</p>
            </div>
            <CreateRoom />
          </div>

          <div className="flex flex-col gap-4 rounded-2xl border border-dashed p-6 md:p-8">
            <h2 className="font-serif text-xl font-bold">¿Te han pasado un código?</h2>
            <JoinByCode />
          </div>
        </section>
      </main>
    </div>
  )
}
