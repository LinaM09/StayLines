import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import heroImg from '../assets/pruebaaa.png'
import Noise from './Noise'
// import LinesSVG from './LinesSVG'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    if (reduceMotion) return

    const ctx = gsap.context(() => {
      const bg = section.querySelector('[data-hero-bg]')
      const content = section.querySelector('[data-hero-content]')
      const badge = section.querySelector('[data-hero-badge]')
      const title = section.querySelector('[data-hero-title]')
      const lead = section.querySelector('[data-hero-lead]')
      const hr = section.querySelector('[data-hero-hr]')
      const desc = section.querySelector('[data-hero-desc]')
      const ctas = section.querySelectorAll('[data-hero-cta]')
      const chips = section.querySelectorAll('[data-hero-chip]')

      // Estado inicial
      gsap.set([badge, title, lead, hr, desc, ctas, chips], { opacity: 0, y: 14 })
      gsap.set(title, { y: 22 })
      gsap.set(bg, { scale: 1.06 })

      // Intro
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .to(bg, { scale: 1, duration: 1.35 }, 0)
        .to(badge, { opacity: 1, y: 0, duration: 0.7 }, 0.15)
        .to(title, { opacity: 1, y: 0, duration: 0.9 }, 0.22)
        .to([lead, hr, desc], { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 }, 0.35)
        .to(ctas, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 }, 0.48)
        .to(chips, { opacity: 1, y: 0, duration: 0.55, stagger: 0.04 }, 0.58)

      // Parallax background
      if (bg) {
        gsap.to(bg, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 1
          }
        })
      }

      // Micro “lift” del contenido en scroll (sutil)
      if (content) {
        gsap.to(content, {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        })
      }

      // Mouse drift (opcional, suave)
      const onMove = (e: MouseEvent) => {
        const r = section.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        gsap.to(content, { x: x * 10, y: -18 + y * 8, duration: 0.6, ease: 'power2.out', overwrite: true })
      }

      section.addEventListener('mousemove', onMove)
      return () => section.removeEventListener('mousemove', onMove)
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="home" className="relative min-h-screen overflow-hidden">
      {/* Imagen */}
      <img
        data-hero-bg
        src={heroImg}
        alt="Stay True"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay y color accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/70 to-black" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-red-500/10 blur-3xl" />

      {/* Lines (por encima del overlay, debajo del noise si quieres) */}
      {/* <LinesSVG className="pointer-events-none absolute inset-0 opacity-80" count={20} /> */}

      <Noise />

      {/* Contenido */}
      <div data-hero-content className="relative mx-auto flex min-h-screen max-w-6xl items-center px-4 py-16">
        <div className="max-w-2xl">
          <p
            data-hero-badge
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
            Drop / Packaging Concept • 2026
          </p>

          <h1 data-hero-title className="mt-5 text-5xl font-extrabold leading-[1.02] tracking-tight text-white md:text-7xl">
            Stay True
          </h1>

          <p data-hero-lead className="mt-3 text-base text-white/70 md:text-lg">
            Prueba de página, versionado 1.0
          </p>

          <div data-hero-hr className="mt-5 h-px w-44 bg-gradient-to-r from-red-400/60 via-white/20 to-transparent" />

          <p data-hero-desc className="mt-5 max-w-xl text-white/70">
            Si Dios quiere se agregan librerias, por el momento Dios no quiere.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              data-hero-cta
              href="#concepto"
              className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
            >
              Ver concepto
            </a>
            <a
              data-hero-cta
              href="#concepto"
              className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition hover:bg-white/10"
            >
              Leer contexto
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-2 text-xs text-white/60">
            {['Totebag', 'Reutilizable', 'Postales', 'Stickers', 'Sorpresas'].map((t) => (
              <span
                key={t}
                data-hero-chip
                className="rounded-full border border-white/10 bg-black/30 px-3 py-1 transition hover:border-white/20 hover:bg-white/5"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
