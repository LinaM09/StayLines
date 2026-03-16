const footerLinks = [
  { label: 'Inicio', href: '#home' },
  { label: 'Concepto', href: '#concepto' },
  { label: 'Quiénes somos', href: '#about' },
  { label: 'Galería', href: '#galeria' }
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-black text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.04),transparent_35%)]" />

      <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white">
                ✦
              </span>

              <span className="text-base font-semibold tracking-wide">
                STAY<span className="text-white/60">.dark</span>
              </span>
            </div>

            <p className="mt-4 max-w-md text-sm leading-7 text-white/65">
              Un concepto visual con estética oscura, identidad marcada y una propuesta
              pensada para transmitir carácter en cada detalle.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/85">
              Navegación
            </h3>

            <ul className="mt-4 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/85">
              Contacto
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li>
                <span className="text-white/85">Ubicación:</span> Bogotá, Colombia
              </li>
              <li>
                <span className="text-white/85">Tel:</span>{' '}
                <a
                  href="tel:3212490647"
                  className="transition hover:text-white"
                >
                  321 249 0647
                </a>
              </li>
              <li>
                <span className="text-white/85">Correo:</span>{' '}
                <a
                  href="mailto:contacto@staydarkstudio.com"
                  className="transition hover:text-white"
                >
                  contacto@staydarkstudio.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 STAY.dark. Todos los derechos reservados.</p>
          <p>Desarrollado por DevKuma.</p>
        </div>
      </div>
    </footer>
  )
}