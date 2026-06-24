import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react'

type HeroSectionProps = {
  isDark: boolean
}

const highlights = [
  'Desarrollo web a medida',
  'Soporte TI integral',
  'Automatización y transformación digital',
]

export default function HeroSection({ isDark }: HeroSectionProps) {
  return (
    <section id="inicio" className="section-shell pt-5 sm:pt-8 lg:pt-16">
      <div data-reveal className="hero-surface grid-pattern reveal-on-scroll overflow-hidden rounded-[1.6rem] px-4 py-5 sm:px-6 sm:py-8 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:rounded-[2rem] lg:px-10 lg:py-12">
        <div className="relative z-10">
          <h1 className="max-w-3xl font-display text-[1.85rem] font-black uppercase leading-[1.08] text-[var(--text)] sm:text-5xl lg:text-6xl">
            La cara visible de tu negocio en tecnología y programación.
          </h1>

          <p className="mt-4 max-w-2xl text-[0.95rem] leading-7 text-[var(--text-soft)] sm:mt-6 sm:text-lg sm:leading-8">
            En Innova IM Tech SpA impulsamos tu negocio con ingeniería informática, desarrollo web, soporte TI, redes y automatización de procesos. Creamos soluciones modernas para empresas que necesitan avanzar con confianza.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4">
            <a
              href="#contacto"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-5 py-3.5 text-center text-sm font-extrabold uppercase tracking-[0.14em] text-white shadow-lg shadow-blue-500/30 sm:w-auto sm:px-6 sm:py-4"
            >
              Solicitar contacto
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="https://wa.me/56963329045"
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--panel)] px-5 py-3.5 text-center text-sm font-bold uppercase tracking-[0.14em] text-[var(--text)] sm:w-auto sm:px-6 sm:py-4"
            >
              Escribir por WhatsApp
            </a>
          </div>

          <div className="mt-6 grid gap-2.5 sm:mt-10 sm:grid-cols-3 sm:gap-3">
            {highlights.map((item) => (
              <div key={item} data-reveal className="card-outline surface-panel reveal-on-scroll hover-lift rounded-[1.35rem] px-4 py-3.5 sm:rounded-3xl sm:px-5 sm:py-4">
                <CheckCircle2 className="mb-2.5 h-5 w-5 text-[var(--primary)] sm:mb-3" />
                <p className="text-sm font-semibold leading-6 text-[var(--text)]">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-7 lg:mt-0">
          <div className="absolute -left-10 top-10 hidden h-40 w-40 rounded-full bg-blue-500/20 blur-3xl lg:block" />
          <div data-reveal className="surface-strong card-outline reveal-on-scroll hover-lift rounded-[1.5rem] p-2.5 sm:rounded-[1.75rem] sm:p-4 lg:rounded-[2rem]">
            <img
              src={isDark ? '/brand/logo-dark.jpeg' : '/brand/logo-light.jpeg'}
              alt="Logo de Innova IM Tech SpA"
              className="w-full rounded-[1.25rem] object-cover sm:rounded-[1.5rem]"
            />
          </div>

          <div className="mt-4 sm:mt-6">
            <div data-reveal className="surface-panel card-outline reveal-on-scroll hover-lift rounded-[1.35rem] p-4 sm:rounded-3xl sm:p-5">
              <div className="inline-flex rounded-2xl bg-[var(--primary)]/10 p-3">
                <ShieldCheck className="h-6 w-6 text-[var(--primary)]" />
              </div>
              <p className="mt-4 text-lg font-extrabold text-[var(--text)]">Seguridad y confianza</p>
              <p className="mt-2 text-sm leading-6 sm:leading-7 text-[var(--text-soft)]">
                Soluciones orientadas a infraestructura segura, soporte confiable y procesos eficientes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
