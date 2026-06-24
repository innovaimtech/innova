import { BadgeCheck, BriefcaseBusiness, Cpu, Layers3 } from 'lucide-react'

const strengths = [
  {
    title: 'Imagen profesional',
    description: 'Una marca tecnológica confiable, limpia y moderna para generar seguridad desde el primer vistazo.',
    icon: BadgeCheck,
  },
  {
    title: 'Desarrollo a medida',
    description: 'Soluciones diseñadas según el objetivo real de tu empresa, sin plantillas genéricas.',
    icon: Cpu,
  },
  {
    title: 'Acompañamiento cercano',
    description: 'Contacto directo con quienes lideran los proyectos y entienden tus necesidades.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Evolución digital',
    description: 'Capacidad para conectar presencia web, soporte técnico e innovación en una misma propuesta.',
    icon: Layers3,
  },
]

const team = [
  {
    name: 'Yusmery Iglesia',
    role: 'Gerente de Proyectos y Soluciones Tecnológicas',
    image: '/brand/yusmery-card.jpeg',
  },
  {
    name: 'Alejandro Muñoz',
    role: 'Gerente de Operaciones',
    image: '/brand/alejandro-card.jpeg',
  },
]

export default function TrustSection() {
  return (
    <section id="equipo" className="section-shell grid gap-6 pb-16 sm:gap-8 sm:pb-20 lg:grid-cols-[0.92fr_1.08fr]">
      <div data-reveal className="surface-panel card-outline reveal-on-scroll rounded-[1.6rem] p-4 sm:rounded-[1.75rem] sm:p-8 lg:rounded-[2rem]">
        <span className="eyebrow">Por qué elegirnos</span>
        <h2 className="mt-4 font-display text-[1.78rem] font-black uppercase leading-tight text-[var(--text)] sm:mt-6 sm:text-3xl">
          Ingeniería informática con foco comercial y operativo.
        </h2>
        <p className="mt-4 text-sm leading-7 text-[var(--text-soft)] sm:mt-5 sm:text-base sm:leading-8">
          Combinamos visión técnica, soporte integral y cercanía con el cliente para entregar soluciones útiles, estables y alineadas con el crecimiento de cada negocio.
        </p>

        <div className="mt-7 grid gap-3 sm:mt-8 sm:gap-4">
          {strengths.map((item) => {
            const Icon = item.icon

            return (
              <div key={item.title} data-reveal className="rounded-[1.35rem] border border-[var(--line)] bg-[var(--panel-strong)] p-4 reveal-on-scroll hover-lift sm:rounded-3xl sm:p-5">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 rounded-2xl bg-[var(--primary)]/10 p-3">
                    <Icon className="h-5 w-5 text-[var(--primary)]" />
                  </div>
                  <div>
                    <p className="text-base font-extrabold text-[var(--text)]">{item.title}</p>
                    <p className="mt-2 text-sm leading-6 text-[var(--text-soft)] sm:leading-7">{item.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="grid gap-5">
        {team.map((member) => (
          <article key={member.name} data-reveal className="surface-strong card-outline reveal-on-scroll hover-lift overflow-hidden rounded-[1.6rem] lg:rounded-[2rem]">
            <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
              <img src={member.image} alt={member.name} className="max-h-[320px] w-full object-cover lg:max-h-none lg:h-full" />
              <div className="flex flex-col justify-center p-5 sm:p-8">
                <h3 className="text-2xl font-extrabold text-[var(--text)] sm:text-3xl">{member.name}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--text-soft)] sm:text-base sm:leading-8">{member.role}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
