import { FormEvent, useState } from 'react'
import { LoaderCircle, MessageCircleMore, Phone, Send } from 'lucide-react'

type ContactForm = {
  nombre: string
  empresa: string
  correo: string
  telefono: string
  mensaje: string
}

const initialForm: ContactForm = {
  nombre: '',
  empresa: '',
  correo: '',
  telefono: '',
  mensaje: '',
}

export default function ContactSection() {
  const [form, setForm] = useState<ContactForm>(initialForm)
  const [status, setStatus] = useState<string>('')
  const [isSending, setIsSending] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSending(true)
    setStatus('')

    try {
      const response = await fetch('/api/contacto', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.mensaje ?? 'No fue posible enviar tu solicitud.')
      }

      setStatus('Solicitud enviada correctamente. Te contactaremos pronto.')
      setForm(initialForm)
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Ocurrió un error al enviar el formulario.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section id="contacto" className="section-shell pb-8 sm:pb-24">
      <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
        <div data-reveal className="surface-panel card-outline reveal-on-scroll rounded-[1.75rem] p-5 sm:p-8 lg:rounded-[2rem]">
          <span className="eyebrow">Contacto directo</span>
          <h2 className="mt-5 font-display text-[1.9rem] font-black uppercase leading-tight text-[var(--text)] sm:mt-6 sm:text-3xl">
            Conversemos sobre tu próximo proyecto.
          </h2>
          <p className="mt-4 text-sm leading-7 text-[var(--text-soft)] sm:mt-5 sm:text-base sm:leading-8">
            Si buscas una web, soporte técnico, automatización o una solución tecnológica a medida, estamos listos para ayudarte.
          </p>

          <div className="mt-6 grid gap-3 sm:mt-8 sm:gap-4">
            <a
              href="https://wa.me/56963329045"
              target="_blank"
              rel="noreferrer"
              className="rounded-[1.35rem] border border-[var(--line)] bg-[var(--panel-strong)] p-4 reveal-on-scroll hover-lift sm:rounded-3xl sm:p-5"
              data-reveal
            >
              <MessageCircleMore className="h-5 w-5 text-[var(--primary)]" />
              <p className="mt-4 text-sm font-bold uppercase tracking-[0.2em] text-[var(--primary)]">WhatsApp</p>
              <p className="mt-2 break-all text-xl font-extrabold text-[var(--text)] sm:text-2xl">+56 963329045</p>
            </a>

            <a href="tel:+56963329045" className="rounded-[1.35rem] border border-[var(--line)] bg-[var(--panel-strong)] p-4 reveal-on-scroll hover-lift sm:rounded-3xl sm:p-5" data-reveal>
              <Phone className="h-5 w-5 text-[var(--primary)]" />
              <p className="mt-4 text-sm font-bold uppercase tracking-[0.2em] text-[var(--primary)]">Llamada directa</p>
              <p className="mt-2 text-lg font-extrabold text-[var(--text)]">Atención comercial y técnica</p>
            </a>

          </div>
        </div>

        <div data-reveal className="surface-strong card-outline reveal-on-scroll rounded-[1.75rem] p-5 sm:p-8 lg:rounded-[2rem]">
          <form className="grid gap-4 sm:gap-5" onSubmit={handleSubmit}>
            <div className="grid gap-4 md:grid-cols-2 sm:gap-5">
              <label className="grid gap-2 text-sm font-semibold text-[var(--text)]">
                Nombre
                <input
                  required
                  value={form.nombre}
                  onChange={(event) => setForm((prev) => ({ ...prev, nombre: event.target.value }))}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3.5 outline-none focus:border-[var(--primary)] sm:py-4"
                  placeholder="Tu nombre"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[var(--text)]">
                Empresa
                <input
                  value={form.empresa}
                  onChange={(event) => setForm((prev) => ({ ...prev, empresa: event.target.value }))}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3.5 outline-none focus:border-[var(--primary)] sm:py-4"
                  placeholder="Nombre de tu empresa"
                />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2 sm:gap-5">
              <label className="grid gap-2 text-sm font-semibold text-[var(--text)]">
                Correo
                <input
                  required
                  type="email"
                  value={form.correo}
                  onChange={(event) => setForm((prev) => ({ ...prev, correo: event.target.value }))}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3.5 outline-none focus:border-[var(--primary)] sm:py-4"
                  placeholder="contacto@empresa.com"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[var(--text)]">
                Teléfono
                <input
                  value={form.telefono}
                  onChange={(event) => setForm((prev) => ({ ...prev, telefono: event.target.value }))}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3.5 outline-none focus:border-[var(--primary)] sm:py-4"
                  placeholder="+56 9..."
                />
              </label>
            </div>

            <label className="grid gap-2 text-sm font-semibold text-[var(--text)]">
              Cuéntanos qué necesitas
              <textarea
                required
                rows={6}
                value={form.mensaje}
                onChange={(event) => setForm((prev) => ({ ...prev, mensaje: event.target.value }))}
                className="rounded-[1.35rem] border border-[var(--line)] bg-[var(--bg)] px-4 py-3.5 outline-none focus:border-[var(--primary)] sm:rounded-[1.5rem] sm:py-4"
                placeholder="Describe tu proyecto, necesidad o servicio requerido."
              />
            </label>

            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <button
                type="submit"
                disabled={isSending}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-6 py-4 text-sm font-extrabold uppercase tracking-[0.14em] text-white shadow-lg shadow-blue-500/30 disabled:cursor-not-allowed disabled:opacity-70 md:ml-auto md:w-auto"
              >
                {isSending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {isSending ? 'Enviando' : 'Enviar solicitud'}
              </button>
            </div>

            {status ? (
              <div className="rounded-3xl border border-[var(--line)] bg-[var(--primary)]/10 px-4 py-4 text-sm font-medium text-[var(--text)]">
                {status}
              </div>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  )
}
