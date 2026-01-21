import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    if (reduceMotion) return

    const ctx = gsap.context(() => {
      const header = section.querySelector('[data-about-header]')
      const left = section.querySelector('[data-about-left]')
      const right = section.querySelector('[data-about-right]')
      const btns = section.querySelectorAll('[data-about-btn]')

      gsap.set([header, left, right], { opacity: 0, y: 22, filter: 'blur(10px)' })
      gsap.set(btns, { opacity: 0, y: 10 })

      gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { trigger: section, start: 'top 75%' }
      })
        .to(header, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9 })
        .to([left, right], { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.0, stagger: 0.18 }, '-=0.35')
        .to(btns, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, '-=0.25')
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="bg-black py-16">

      <div className="mx-auto max-w-6xl px-4">
  
        <div data-about-header className="mb-8">
          <div className="flex items-center gap-4">
            <p className="text-xs font-semibold tracking-[0.25em] text-white/60">CAPÍTULO 03</p>
            <div className="h-px flex-1 bg-gradient-to-r from-white/20 via-white/10 to-transparent" />
          </div>

          <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-white md:text-3xl">
            Quiénes somos
          </h3>

          <p className="mt-2 max-w-2xl text-sm leading-7 text-white/60 md:text-base">
            Stay True no es una marca “bonita”. Es postura, intención y hacer lo que nos gusta sin pedir permiso.
          </p>
        </div>


        <div className="grid gap-6 md:grid-cols-12">
      
          <article
            data-about-left
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur md:col-span-5"
          >
      
            <div className="absolute inset-0">
              <div className="absolute -top-8 left-6 h-24 w-24 rounded-full bg-red-500/25 blur-2xl" />
              <div className="absolute bottom-10 -left-10 h-40 w-40 rounded-full bg-red-500/20 blur-3xl" />
              <div className="absolute -right-16 top-24 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/40 to-black/80" />
            </div>

            <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M-10 10 L30 -10 L110 70" stroke="rgba(255,255,255,0.18)" strokeWidth="6" strokeLinecap="round" fill="none" />
              <path d="M90 0 L60 20 L120 50" stroke="rgba(255,255,255,0.12)" strokeWidth="4" strokeLinecap="round" fill="none" />
              <path d="M-20 85 L40 70 L120 110" stroke="rgba(255,255,255,0.14)" strokeWidth="5" strokeLinecap="round" fill="none" />
            </svg>

            <div className="relative p-8">
              <p className="text-xs font-semibold tracking-[0.25em] text-white/60">STAY TRUE</p>

              <h4 className="mt-4 text-5xl font-extrabold leading-[0.9] tracking-tight text-white">
                Stay <span className="text-red-400">True</span>
              </h4>

              <p className="mt-4 max-w-sm text-sm leading-7 text-white/65">
                Diseñamos como vivimos: sin reglas prestadas. Un drop es una historia, un gesto, una postura.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  data-about-btn
                  className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
                >
                  Ver manifiesto
                </button>
                <button
                  data-about-btn
                  className="rounded-2xl border border-white/10 bg-black/30 px-5 py-3 text-sm text-white transition hover:bg-white/10"
                >
                  Explorar identidad
                </button>
              </div>
            </div>
          </article>

          <article
            data-about-right
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur md:col-span-7"
          >
            <h5 className="text-xs font-semibold tracking-[0.2em] text-white/70">QUIÉNES SOMOS</h5>

            <p className="mt-5 text-base leading-7 text-white/70 md:text-lg">
              Stay True es lo que nos mueve. Es donde hacemos lo que nos gusta: diseñamos siempre lo que nosotros mismos
              nos pondríamos; nunca pensando en ser comerciales o yendo a la fácil.
            </p>

            <p className="mt-4 text-base leading-7 text-white/70 md:text-lg">
              No seguimos reglas, ni órdenes. Preferimos construir lenguaje propio: piezas que se sienten reales,
              imperfectas, humanas.
            </p>

            <div className="mt-6 h-px w-full bg-gradient-to-r from-red-400/40 via-white/10 to-transparent" />

            <div className="mt-6 flex flex-wrap gap-2 text-xs text-white/60">
              {['Manifiesto', 'Drop', 'Identidad', 'Postura', 'Packaging'].map((t) => (
                <span key={t} className="rounded-full border border-white/10 bg-black/30 px-3 py-1">
                  {t}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
