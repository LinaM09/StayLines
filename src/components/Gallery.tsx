import { useLayoutEffect, useMemo, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import stay1 from '../assets/Stays/stay1.png'
import stay2 from '../assets/Stays/stay2.png'
import stay3 from '../assets/Stays/stay3.png'
import stay4 from '../assets/Stays/stay4.png'
import stay5 from '../assets/Stays/stay5.png'
import stay6 from '../assets/Stays/stay6.png'


gsap.registerPlugin(ScrollTrigger)

type GalleryItem = {
  id: string
  title: string
  tag?: string
  img: string
}

export default function Gallery() {
  const sectionRef = useRef<HTMLElement | null>(null)

 const items = useMemo<GalleryItem[]>(
  () => [
    { id: '1', title: 'Totebag — Front', tag: 'Packaging', img: stay1 },
    { id: '2', title: 'Totebag — Detail', tag: 'Print', img: stay2 },
    { id: '3', title: 'Stickers', tag: 'Extras', img: stay3 },
    { id: '4', title: 'Postales', tag: 'Editorial', img: stay4 },
    { id: '5', title: 'Bolsa — Kraft', tag: 'Reusable', img: stay5 },
    { id: '6', title: 'Set completo', tag: 'Drop', img: stay6 }
  ],
  []
)


  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    if (reduceMotion) return

    const ctx = gsap.context(() => {
      const header = section.querySelector('[data-gallery-header]')
      const cards = gsap.utils.toArray<HTMLElement>(section.querySelectorAll('[data-gallery-card]'))

      // estado inicial
      gsap.set(cards, { opacity: 0, y: 26, filter: 'blur(10px)' })
      gsap.set(header, { opacity: 0, y: 16, filter: 'blur(6px)' })

      gsap.to(header, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 78%' }
      })

      gsap.to(cards, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1.0,
        ease: 'power3.out',
        stagger: 0.09,
        scrollTrigger: { trigger: section, start: 'top 72%' }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="galeria" className="bg-black py-16">
      <div className="mx-auto max-w-6xl px-4">
     
        <div data-gallery-header className="mb-8">
          <div className="flex items-center gap-4">
            <p className="text-xs font-semibold tracking-[0.25em] text-white/60">CAPÍTULO 02</p>

            <div className="h-px flex-1 bg-gradient-to-r from-white/20 via-white/10 to-transparent" />
          </div>

          <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-white md:text-3xl">
            Galería de piezas
          </h3>

          <p className="mt-2 max-w-2xl text-sm leading-7 text-white/60 md:text-base">
            Una vista curada del empaque, detalles y extras del drop. (Podemos convertir esto en lightbox después).
          </p>
        </div>

      
        <div className="grid gap-4 md:grid-cols-12">
          {items.map((it, idx) => {
          
            const col =
              idx === 0 ? 'md:col-span-7' :
              idx === 1 ? 'md:col-span-5' :
              idx === 2 ? 'md:col-span-4' :
              idx === 3 ? 'md:col-span-4' :
              idx === 4 ? 'md:col-span-4' :
              'md:col-span-12'

            const height =
              idx === 0 ? 'h-[320px] md:h-[420px]' :
              idx === 1 ? 'h-[260px] md:h-[420px]' :
              idx === 5 ? 'h-[260px] md:h-[360px]' :
              'h-[220px] md:h-[260px]'

            return (
              <article
                key={it.id}
                data-gallery-card
                className={`${col} group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur`}
              >
                {/* Imagen */}
                <div className={`${height} relative`}>
                  <img
                    src={it.img}
                    alt={it.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/70" />
                </div>

                {/* Texto */}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  {it.tag && (
                    <span className="inline-flex items-center rounded-full border border-white/10 bg-black/35 px-3 py-1 text-xs text-white/70">
                      {it.tag}
                    </span>
                  )}

                  <h4 className="mt-3 text-lg font-semibold text-white">{it.title}</h4>
                  <p className="mt-1 text-sm text-white/60">Click para ver más (luego lo hacemos lightbox)</p>
                </div>

                {/* Hover overlay sutil */}
                <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                  <div className="absolute inset-0 bg-white/5" />
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
