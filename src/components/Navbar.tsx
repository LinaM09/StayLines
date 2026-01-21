import { useEffect, useState } from 'react'

const navLinks = [
  { label: 'Inicio', href: '#home' },
  { label: 'Concepto', href: '#concepto' },
  { label: 'Quiénes somos', href: '#about' },
  { label: 'Galería', href: '#galeria' }
]

export default function Navbar() {
  const [active, setActive] = useState<string>('#home')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter(Boolean) as HTMLElement[]

    const onScroll = () => {
      setScrolled(window.scrollY > 8)

      const scrollY = window.scrollY + 140
      for (const sec of sections) {
        if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
          setActive(`#${sec.id}`)
        }
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const headerClass = scrolled
    ? 'bg-black/75 border-white/15'
    : 'bg-black/40 border-white/10'

  return (
    <header className={`sticky top-0 z-50 border-b backdrop-blur transition ${headerClass}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#home" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/10">
            ✦
          </span>
          <span className="text-sm font-semibold tracking-wide text-white">
            STAY<span className="text-white/60">.dark</span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((l) => {
            const isActive = active === l.href
            return (
              <a
                key={l.href}
                href={l.href}
                className={`relative text-sm transition ${
                  isActive ? 'text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                {l.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px w-full origin-left bg-white transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white transition hover:bg-white/10">
            Entrar
          </button>
          <button className="rounded-xl bg-white px-3 py-2 text-sm font-semibold text-black transition hover:bg-white/90">
            Empezar
          </button>
        </div>

        <button
          className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white transition hover:bg-white/10 md:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          <div className="absolute right-0 top-0 h-full w-[86%] max-w-sm border-l border-white/10 bg-black/90 p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold tracking-wide text-white">
                STAY<span className="text-white/60">.dark</span>
              </span>

              <button
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white transition hover:bg-white/10"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <nav className="mt-6 flex flex-col gap-4">
              {navLinks.map((l) => {
                const isActive = active === l.href
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`rounded-2xl border px-4 py-3 text-sm transition ${
                      isActive
                        ? 'border-white/20 bg-white/10 text-white'
                        : 'border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {l.label}
                  </a>
                )
              })}
            </nav>

            <div className="mt-6 flex gap-2">
              <button className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white transition hover:bg-white/10">
                Entrar
              </button>
              <button className="flex-1 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-white/90">
                Empezar
              </button>
            </div>

            <p className="mt-6 text-xs leading-6 text-white/50">
              Tip: presiona <span className="text-white/70">Esc</span> para cerrar.
            </p>
          </div>
        </div>
      )}
    </header>
  )
}
