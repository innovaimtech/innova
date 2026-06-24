import { useEffect, useState } from 'react'
import { MessageCircleMore, Phone, SendHorizontal, X } from 'lucide-react'

export default function FloatingContactButtons() {
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    if (!isExpanded) {
      return undefined
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsExpanded(false)
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [isExpanded])

  return (
    <div className="floating-fab-shell lg:hidden">
      <div className={`floating-fab-menu ${isExpanded ? 'floating-fab-menu-open' : ''}`}>
        <a
          href="https://wa.me/56963329045"
          target="_blank"
          rel="noreferrer"
          onClick={() => setIsExpanded(false)}
          className={`floating-fab-option floating-fab-option-primary ${isExpanded ? 'floating-fab-option-open' : ''}`}
          aria-label="Contactar por WhatsApp"
        >
          <MessageCircleMore className="h-5 w-5" />
          <span>WhatsApp</span>
        </a>

        <a
          href="tel:+56963329045"
          onClick={() => setIsExpanded(false)}
          className={`floating-fab-option ${isExpanded ? 'floating-fab-option-open' : ''}`}
          aria-label="Llamar por teléfono"
        >
          <Phone className="h-5 w-5 text-[var(--primary)]" />
          <span>Llamar</span>
        </a>

        <a
          href="#contacto"
          onClick={() => setIsExpanded(false)}
          className={`floating-fab-option ${isExpanded ? 'floating-fab-option-open' : ''}`}
          aria-label="Ir al formulario de contacto"
        >
          <SendHorizontal className="h-5 w-5 text-[var(--primary)]" />
          <span>Contacto</span>
        </a>
      </div>

      <button
        type="button"
        onClick={() => setIsExpanded((current) => !current)}
        className={`floating-fab-trigger ${isExpanded ? 'floating-fab-trigger-open' : ''}`}
        aria-label={isExpanded ? 'Cerrar accesos rápidos' : 'Abrir accesos rápidos'}
        aria-expanded={isExpanded}
      >
        {isExpanded ? <X className="h-6 w-6" /> : <MessageCircleMore className="h-6 w-6" />}
      </button>
    </div>
  )
}
