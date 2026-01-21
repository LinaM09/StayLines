import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Concept() {
  const sectionRef = useRef<HTMLElement | null>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    if (reduceMotion) return

    const ctx = gsap.context(() => {
      const header = section.querySelector('[data-concept-header]')
      const kicker = section.querySelector('[data-concept-kicker]')
      const title = section.querySelector('[data-concept-title]')
      const rule = section.querySelector('[data-concept-rule]')

      const cards = gsap.utils.toArray<HTMLElement>(section.querySelectorAll('[data-concept-card]'))
      const chips = gsap.utils.toArray<HTMLElement>(section.querySelectorAll('[data-concept-chip]'))
      const buttons = gsap.utils.toArray<HTMLElement>(section.querySelectorAll('[data-concept-btn]'))

      gsap.set([kicker, title, rule], { opacity: 0, y: 16, filter: 'blur(6px)' })
      gsap.set(cards, { opacity: 0, y: 34, filter: 'blur(10px)' })
      gsap.set(chips, { opacity: 0, y: 10 })
      gsap.set(buttons, { opacity: 0, y: 10 })

      gsap.to([kicker, title, rule], {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: header ?? section,
          start: 'top 78%'
        }
      })

      gsap.to(cards, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1.05,
        ease: 'power3.out',
        stagger: 0.18,
        scrollTrigger: {
          trigger: section,
          start: 'top 72%'
        }
      })

      gsap.to(chips, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.05,
        scrollTrigger: { trigger: section, start: 'top 66%' }
      })

      gsap.to(buttons, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: section, start: 'top 64%' }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="concepto" className="bg-black py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div data-concept-header className="mb-8">
          <div className="flex items-center gap-4">
            <p
              data-concept-kicker
              className="text-xs font-semibold tracking-[0.25em] text-white/60"
            >
              CAPÍTULO 01
            </p>

            <div
              data-concept-rule
              className="h-px flex-1 bg-gradient-to-r from-white/20 via-white/10 to-transparent"
            />
          </div>

          <h3
            data-concept-title
            className="mt-4 text-2xl font-extrabold tracking-tight text-white md:text-3xl"
          >
            Concepto y narrativa
          </h3>

          <p className="mt-2 max-w-2xl text-sm leading-7 text-white/60 md:text-base">
            Un bloque editorial para entender la intención del drop, el empaque y la idea detrás de
            “Stay True”.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <article
            data-concept-card
            className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur"
          >
            <h2 className="text-xs font-semibold tracking-[0.2em] text-white/70">CONTEXTO</h2>

            <p className="mt-4 text-sm leading-7 text-white/70 md:text-base">
              En esta entrega elegimos salir de la rutina y darle un obsequio a nuestros clientes y
              amigxs. Como es fidelidad nuestro, los productos siempre vienen incluidos con una
              postal, calcomanías y sorpresas aparte del producto principal.
            </p>

            <p className="mt-4 text-sm leading-7 text-white/70 md:text-base">
              En esta ocasión será una <span className="font-semibold text-white">Totebag</span> junto
              con el empaque principal, que es un empaque reutilizable.
            </p>

            <div className="mt-6 flex flex-wrap gap-2 text-xs text-white/60">
              {['Packaging', 'Totebag', 'Obsequios', 'Reutilizable'].map((t) => (
                <span
                  key={t}
                  data-concept-chip
                  className="rounded-full border border-white/10 bg-black/30 px-3 py-1"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>

          <article
            data-concept-card
            className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur"
          >
            <h2 className="text-xs font-semibold tracking-[0.2em] text-white/70">DESCRIPCIÓN</h2>
            <p className="mt-4 text-3xl font-extrabold tracking-tight text-white">STAY TRUE</p>

            <p className="mt-4 text-sm leading-7 text-white/70 md:text-base">
              Stay True es lo que nos mueve. Es donde hacemos lo que nos gusta: diseñamos siempre lo
              que nosotros mismos nos pondríamos, sin pensar en ser comerciales.
            </p>

            <p className="mt-4 text-sm leading-7 text-white/70 md:text-base">
              Realizamos un packaging con base en una totebag y una bolsa de mano reutilizable de
              cartón. También incluimos una edición de termos por temporada, que solo tendrá movida en
              una única colección.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                data-concept-btn
                className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
              >
                Ver colección
              </button>
              <button
                data-concept-btn
                className="rounded-2xl border border-white/10 bg-black/30 px-5 py-3 text-sm text-white transition hover:bg-white/10"
              >
                Conocer el empaque
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
