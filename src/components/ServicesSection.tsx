import { useEffect, useState } from 'react'
import { ChartNoAxesColumnIncreasing, Code2, Headset, Network, Settings, X } from 'lucide-react'

const services = [
  {
    title: 'Desarrollo web',
    description: 'Sitios web modernos, aplicaciones a medida y experiencias digitales orientadas a conversión.',
    icon: Code2,
    label: 'Presencia digital',
    details: [
      'Creamos páginas corporativas, landing pages y soluciones web a medida.',
      'Diseñamos experiencias modernas, rápidas y alineadas con tu identidad visual.',
      'Buscamos que tu empresa proyecte confianza y convierta visitas en contactos.',
    ],
  },
  {
    title: 'Soporte TI',
    description: 'Soporte técnico y mantenimiento integral para asegurar continuidad operativa en tu empresa.',
    icon: Headset,
    label: 'Continuidad operativa',
    details: [
      'Brindamos respaldo técnico para prevenir y resolver incidencias operativas.',
      'Damos soporte a equipos, plataformas y tareas críticas del día a día.',
      'El objetivo es que tu operación continúe estable y sin interrupciones.',
    ],
  },
  {
    title: 'Redes y servidores',
    description: 'Infraestructura tecnológica segura y eficiente con foco en estabilidad y rendimiento.',
    icon: Network,
    label: 'Infraestructura segura',
    details: [
      'Implementamos y optimizamos redes, servidores y conectividad empresarial.',
      'Priorizamos seguridad, rendimiento y disponibilidad de los recursos tecnológicos.',
      'Así tu empresa trabaja sobre una base técnica más sólida y confiable.',
    ],
  },
  {
    title: 'Automatización de procesos',
    description: 'Optimización de tareas repetitivas para mejorar tiempos, control y productividad.',
    icon: Settings,
    label: 'Eficiencia interna',
    details: [
      'Analizamos tareas repetitivas que generan demoras o errores manuales.',
      'Creamos automatizaciones para mejorar tiempos de respuesta y control interno.',
      'Esto permite una operación más eficiente y mejor uso de tus recursos.',
    ],
  },
  {
    title: 'Transformación digital',
    description: 'Innovación tecnológica aplicada a tu negocio para crecer con herramientas reales.',
    icon: ChartNoAxesColumnIncreasing,
    label: 'Crecimiento estratégico',
    details: [
      'Ayudamos a modernizar la forma en que tu empresa opera y se comunica.',
      'Integramos herramientas tecnológicas que sí aportan valor al negocio.',
      'La meta es crecer con procesos más inteligentes, escalables y competitivos.',
    ],
  },
]

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState<(typeof services)[number] | null>(null)

  useEffect(() => {
    if (!selectedService) {
      return undefined
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedService(null)
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscape)
    }
  }, [selectedService])

  return (
    <section id="servicios" className="section-shell py-16 sm:py-20">
      <div data-reveal className="surface-panel card-outline reveal-on-scroll rounded-[1.6rem] p-4 sm:rounded-[1.75rem] sm:p-8 lg:rounded-[2rem] lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          <div className="flex flex-col gap-5">
            <span className="eyebrow w-fit">Servicios principales</span>
            <h2 className="font-display text-[1.78rem] font-black uppercase leading-tight text-[var(--text)] sm:text-4xl">
              Servicios en lista, claros y fáciles de explorar.
            </h2>
            <p className="max-w-2xl text-sm leading-7 text-[var(--text-soft)] sm:text-lg sm:leading-8">
              Selecciona un servicio para ver una explicación más clara de cómo puede aportar a tu negocio.
            </p>
          </div>

          <div className="rounded-[1.35rem] border border-[var(--line)] bg-[var(--panel-strong)] p-2 sm:rounded-[1.75rem] sm:p-4">
            <div className="space-y-3">
              {services.map((service, index) => {
                const Icon = service.icon

                return (
                  <button
                    key={service.title}
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="group flex w-full flex-col items-start gap-4 rounded-[1.35rem] border border-[var(--line)] bg-[var(--panel)] px-4 py-4 text-left transition hover-lift hover:border-[var(--primary)] hover:bg-[var(--primary)]/5 sm:flex-row sm:items-center sm:justify-between sm:rounded-[1.5rem]"
                  >
                    <div className="flex items-start gap-4">
                      <div className="inline-flex rounded-2xl bg-[var(--primary)]/10 p-3 shrink-0">
                        <Icon className="h-5 w-5 text-[var(--primary)]" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--primary)]">
                          0{index + 1} · {service.label}
                        </p>
                        <h3 className="mt-1 text-lg font-extrabold text-[var(--text)]">{service.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-[var(--text-soft)] sm:leading-7">{service.description}</p>
                      </div>
                    </div>

                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {selectedService ? (
        <div className="service-modal-overlay fixed inset-0 z-50 flex items-end justify-center bg-slate-950/65 px-3 py-3 backdrop-blur-sm sm:items-center sm:px-6 sm:py-10">
          <div className="absolute inset-0" onClick={() => setSelectedService(null)} aria-hidden="true" />

          <article className="service-modal-sheet surface-strong card-outline relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[1.75rem] p-5 sm:rounded-[2rem] sm:p-8">
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              className="absolute right-4 top-4 inline-flex rounded-full border border-[var(--line)] bg-[var(--panel)] p-2 text-[var(--text)] sm:right-5 sm:top-5"
              aria-label="Cerrar ventana"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="pr-10 sm:pr-12">
              <span className="eyebrow">{selectedService.label}</span>
              <h3 className="mt-4 text-2xl font-extrabold text-[var(--text)] sm:mt-5 sm:text-3xl">{selectedService.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--text-soft)] sm:mt-4 sm:text-base sm:leading-8">{selectedService.description}</p>
            </div>

            <div className="accent-line mt-6 h-px w-full sm:mt-8" />

            <div className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
              {selectedService.details.map((detail) => (
                <div key={detail} className="rounded-3xl border border-[var(--line)] bg-[var(--panel)] px-4 py-4 sm:px-5">
                  <p className="text-sm leading-6 text-[var(--text)] sm:leading-7">{detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-stretch sm:mt-8 sm:justify-end">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-extrabold uppercase tracking-[0.14em] text-white sm:w-auto"
              >
                Cerrar
              </button>
            </div>
          </article>
        </div>
      ) : null}
    </section>
  )
}
