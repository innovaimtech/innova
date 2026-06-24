import { ArrowUpRight, MessageCircleMore, Phone, SendHorizontal } from 'lucide-react'

const quickLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Misión y visión', href: '#mision-vision' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'Contacto', href: '#contacto' },
]

export default function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg-muted)]">
      <div className="section-shell py-10 sm:py-14">
        <div className="surface-panel card-outline grid gap-8 rounded-[1.6rem] p-5 sm:gap-10 sm:rounded-[2rem] sm:p-8 lg:grid-cols-[1.2fr_0.8fr_1fr]">
          <div>
            <p className="font-display text-lg font-bold uppercase tracking-[0.16em] text-[var(--text)] sm:text-xl">Innova IM Tech SpA</p>
            <p className="mt-3 max-w-sm text-sm leading-7 text-[var(--text-soft)] sm:text-base">
              Soluciones tecnológicas, programación, soporte TI e innovación digital para empresas que necesitan una presencia profesional y una operación más eficiente.
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:mt-6">
              <a
                href="https://wa.me/56963329045"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-extrabold uppercase tracking-[0.14em] text-white shadow-lg shadow-blue-500/20 sm:w-fit"
              >
                Contactar ahora
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-[var(--primary)]">Navegación</p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-[var(--text-soft)]">
              {quickLinks.map((link) => (
                <a key={link.href} href={link.href} className="transition hover:text-[var(--primary)]">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-[var(--primary)]">Contacto</p>
            <div className="mt-4 flex flex-col gap-4">
              <a href="tel:+56963329045" className="inline-flex items-start gap-3 text-sm text-[var(--text-soft)] transition hover:text-[var(--primary)]">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" />
                <span>+56 963329045</span>
              </a>
              <a
                href="https://wa.me/56963329045"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-start gap-3 text-sm text-[var(--text-soft)] transition hover:text-[var(--primary)]"
              >
                <MessageCircleMore className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" />
                <span>WhatsApp directo comercial</span>
              </a>
              <a href="#contacto" className="inline-flex items-start gap-3 text-sm text-[var(--text-soft)] transition hover:text-[var(--primary)]">
                <SendHorizontal className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" />
                <span>Formulario comercial y técnico en la web</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)] sm:mt-8">
          <p>Innova IM Tech SpA · Soluciones tecnológicas e informática para empresas.</p>
        </div>
      </div>
    </footer>
  )
}
