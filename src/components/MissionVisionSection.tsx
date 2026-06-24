import { Eye, Target } from 'lucide-react'

const statements = [
  {
    title: 'Misión',
    description:
      'Entregar soluciones tecnológicas e informáticas confiables, modernas y adaptadas a las necesidades reales de cada cliente, aportando valor mediante desarrollo web, soporte TI, infraestructura, automatización y acompañamiento profesional.',
    icon: Target,
  },
  {
    title: 'Visión',
    description:
      'Ser una empresa referente en soluciones tecnológicas e innovación informática, reconocida por impulsar el crecimiento de los negocios con servicios de calidad, cercanía profesional y una propuesta digital sólida y sostenible.',
    icon: Eye,
  },
]

export default function MissionVisionSection() {
  return (
    <section id="mision-vision" className="section-shell pb-16 sm:pb-20">
      <div data-reveal className="surface-panel card-outline reveal-on-scroll rounded-[1.6rem] p-4 sm:rounded-[1.75rem] sm:p-8 lg:rounded-[2rem] lg:p-10">
        <div className="max-w-3xl">
          <span className="eyebrow">Identidad empresarial</span>
          <h2 className="mt-4 font-display text-[1.78rem] font-black uppercase leading-tight text-[var(--text)] sm:mt-6 sm:text-4xl">
            Misión y visión con enfoque profesional y tecnológico.
          </h2>
          <p className="mt-4 text-sm leading-7 text-[var(--text-soft)] sm:mt-5 sm:text-lg sm:leading-8">
            Definimos nuestra empresa con una base clara: resolver necesidades reales con tecnología útil, acompañamiento cercano y una mirada de crecimiento para cada cliente.
          </p>
        </div>

        <div className="mt-7 grid gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-2">
          {statements.map((item) => {
            const Icon = item.icon

            return (
              <article key={item.title} data-reveal className="surface-strong card-outline reveal-on-scroll hover-lift rounded-[1.35rem] p-4 sm:rounded-[1.75rem] sm:p-7">
                <div className="inline-flex rounded-2xl bg-[var(--primary)]/10 p-3">
                  <Icon className="h-6 w-6 text-[var(--primary)]" />
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-[var(--primary)] sm:mt-5">{item.title}</p>
                <h3 className="mt-2 text-xl font-extrabold text-[var(--text)] sm:text-2xl">{item.title} empresarial</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--text-soft)] sm:mt-4 sm:leading-8">{item.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
