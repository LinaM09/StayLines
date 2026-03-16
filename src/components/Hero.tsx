import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import heroImg from '../assets/pruebaaa.png'
import Noise from './Noise'
import TattooTicker from './TattooTicker'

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
      const desc = section.querySelector('[data-hero-desc]')
      const cta = section.querySelector('[data-hero-cta]')
      const ticker = section.querySelector('[data-hero-ticker]')

      gsap.set([badge, title, desc, cta, ticker], {
        opacity: 0,
        y: 18
      })

      gsap.set(title, { y: 24 })
      gsap.set(bg, { scale: 1.04 })

      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .to(bg, { scale: 1, duration: 1.3 }, 0)
        .to(badge, { opacity: 1, y: 0, duration: 0.65 }, 0.18)
        .to(title, { opacity: 1, y: 0, duration: 0.85 }, 0.24)
        .to(desc, { opacity: 1, y: 0, duration: 0.7 }, 0.34)
        .to(cta, { opacity: 1, y: 0, duration: 0.55 }, 0.42)
        .to(ticker, { opacity: 1, y: 0, duration: 0.6 }, 0.5)

      if (bg) {
        gsap.to(bg, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 1
          }
        })
      }

      if (content) {
        gsap.to(content, {
          y: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[100svh] overflow-hidden bg-black"
    >
      <img
        data-hero-bg
        src={heroImg}
        alt="Stay True"
        className="absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-[68%_center] lg:object-center"
      />

      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/45 to-black/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(239,68,68,0.12),transparent_32%)]" />

      <Noise />

      <div
        data-hero-content
        className="relative mx-auto flex min-h-[100svh] max-w-7xl items-center px-5 pb-28 pt-28 sm:px-6 md:pt-32 lg:px-8 lg:pt-36"
      >
        <div className="relative z-10 w-full max-w-[580px]">
          <p
            data-hero-badge
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] text-white/80 backdrop-blur sm:text-xs"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
            Drop / Packaging Concept • 2026
          </p>

          <h1
            data-hero-title
            className="mt-5 max-w-[10ch] text-4xl font-extrabold leading-[0.95] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Stay True
          </h1>

          <p
            data-hero-desc
            className="mt-4 max-w-[32rem] text-sm leading-7 text-white/72 sm:text-base"
          >
            Un concepto visual con carácter, estética oscura y una identidad pensada
            para sentirse auténtica en cada detalle.
          </p>

          <div className="mt-7">
            <a
              data-hero-cta
              href="#concepto"
              className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-black transition duration-200 hover:bg-white/90"
            >
              Ver concepto
            </a>
          </div>
        </div>
      </div>

      <div
        data-hero-ticker
        className="absolute bottom-0 left-0 z-20 w-full"
      >
        <TattooTicker />
      </div>
    </section>
   
  )
}