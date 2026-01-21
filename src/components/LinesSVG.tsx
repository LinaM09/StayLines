import { useLayoutEffect, useMemo, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type Line = { x1: number; y1: number; x2: number; y2: number; w: number; a: number }

function rnd(min: number, max: number) {
  return Math.random() * (max - min) + min
}

export default function LinesSVG({
  count = 10,
  className = ''
}: {
  count?: number
  className?: string
}) {
  const rootRef = useRef<HTMLDivElement | null>(null)

  const lines = useMemo<Line[]>(() => {

    return Array.from({ length: count }).map(() => {
      const x1 = rnd(-5, 105)
      const y1 = rnd(0, 100)

      const len = rnd(55, 95)
      const ang = rnd(-18, 18) * (Math.PI / 180)

      const x2 = x1 + Math.cos(ang) * len
      const y2 = y1 + Math.sin(ang) * len

      return {
        x1,
        y1,
        x2,
        y2,
        w: rnd(0.6, 1.15),
        a: rnd(0.05, 0.12)
      }
    })
  }, [count])

  useLayoutEffect(() => {
    const el = rootRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      const linesEls = gsap.utils.toArray<SVGLineElement>('[data-line]')
      const svgEl = el.querySelector('svg')

      linesEls.forEach((ln) => {
        const len = ln.getTotalLength?.() ?? 260
        gsap.set(ln, { strokeDasharray: len, strokeDashoffset: len })
      })

      gsap.timeline({ defaults: { ease: 'power2.out' } }).to(linesEls, {
        strokeDashoffset: 0,
        duration: 1.3,
        stagger: { each: 0.06, from: 'random' }
      })

      gsap.to(linesEls, {
        x: () => rnd(-6, 6),
        y: () => rnd(-4, 4),
        duration: () => rnd(6, 10),
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: { each: 0.08, from: 'random' }
      })

      if (svgEl) {
        gsap.to(svgEl, {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        })
      }
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} className={className}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          {/* ✅ Glow suave */}
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="1.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {lines.map((l, idx) => (
          <line
            key={idx}
            data-line
            x1={l.x1}
            y1={l.y1}
            x2={l.x2}
            y2={l.y2}
            stroke="rgba(255,255,255,0.45)" 
            strokeWidth={l.w}
            opacity={l.a}
            strokeLinecap="round"
            filter="url(#softGlow)"
          />
        ))}
      </svg>
    </div>
  )
}
